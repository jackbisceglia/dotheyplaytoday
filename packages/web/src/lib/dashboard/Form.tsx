import { toggleSubscriptionSelection } from "@dtpt/core/modules/subscriptions/selection";
import type { Subject } from "@dtpt/core/modules/subjects/schema";
import { SubscriptionPolicy } from "@dtpt/core/modules/subscriptions/policy";
import { Match } from "effect";
import { useSearchParams } from "@solidjs/router";
import { createSignal, createStore, Show } from "solid-js";

import type { SubjectsResult } from "../subjects.js";
import { withApiClient } from "../api.js";
import { useSelectionRejection } from "../ui/useSelectionRejection.js";
import { isValidSendTime, sendTime } from "../time.js";
import { CatalogPicker } from "./CatalogPicker.jsx";
import type { Preferences } from "./preferences.js";
import { Roster } from "./Roster.jsx";
import { Schedule } from "./Schedule.jsx";
import type { ScheduleRow } from "./schedule.js";
import { SendTimeSentence } from "./SendTimeSentence.jsx";

const capacity = SubscriptionPolicy.subject.constraints.max;

const subjectKey = (subject: Subject) =>
  Match.value(subject.details).pipe(
    Match.tag(
      "sports_team",
      (team) => `${team.league.id}-${team.abbreviation.toLowerCase()}`,
    ),
    Match.tag("mma_fighter", "mma_tracking", () => subject.id),
    Match.exhaustive,
  );

type FormState = {
  mode: "view" | "editing" | "saving";
  picks: readonly Subject[];
  addedPickId: string | undefined;
  seconds: number;
  error: string | undefined;
  message: string | undefined;
};

export function Form(props: {
  readonly preferences: Preferences;
  readonly subjects: SubjectsResult;
  readonly scheduleRows: readonly ScheduleRow[];
  readonly onSaved: () => void;
}) {
  const savedSubjects = () =>
    props.preferences.subscriptions.map((subscription) => subscription.subject);
  const savedTimes = () => [
    ...new Set(
      props.preferences.subscriptions.map(
        (subscription) => subscription.schedule.sendAtSecondsLocal,
      ),
    ),
  ];
  const [state, setState] = createStore<FormState>({
    mode: "view",
    picks: [],
    addedPickId: undefined,
    seconds: sendTime.default,
    error: undefined,
    message: undefined,
  });
  const rejection = useSelectionRejection(
    `You can make up to ${capacity.toString()} picks. Remove one to make room.`,
  );
  let editButton: HTMLButtonElement | undefined;
  let editorTitle: HTMLHeadingElement | undefined;
  const isEditing = () => state.mode !== "view";
  const isSaving = () => state.mode === "saving";
  const picks = () => (isEditing() ? state.picks : savedSubjects());
  const isEmptyDraft = () => isEditing() && state.picks.length === 0;
  // Hover previews matching events; a pin filters to them and takes precedence.
  // Ignore a URL pin when that subject is no longer selected.
  const [search, setSearch] = useSearchParams();
  const [hoveredId, setHoveredId] = createSignal<string>();
  const pinnedSubject = () =>
    savedSubjects().find((subject) => subjectKey(subject) === search.team);
  const pinnedId = () => pinnedSubject()?.id;
  const setPinnedSubject = (subject: Subject | undefined) => {
    setSearch({ team: subject && subjectKey(subject) }, { replace: true });
  };

  const beginEdit = () => {
    setHoveredId(undefined);
    setPinnedSubject(undefined);
    setState((draft) => {
      draft.mode = "editing";
      draft.picks = savedSubjects();
      draft.addedPickId = undefined;
      draft.seconds = savedTimes()[0] ?? sendTime.default;
      draft.error = undefined;
      draft.message = undefined;
    });
    queueMicrotask(() => editorTitle?.focus());
  };
  const finishEdit = (saved: boolean) => {
    setState((draft) => {
      draft.mode = "view";
      draft.addedPickId = undefined;
      draft.error = undefined;
      draft.message = saved ? "Your picks and send time are saved." : undefined;
    });
    rejection.clearRejection();
    queueMicrotask(() => editButton?.focus());
  };
  const toggle = (subject: Subject) => {
    if (state.mode !== "editing") return;
    const next = toggleSubscriptionSelection(state.picks, subject);
    if (next.length > capacity) {
      rejection.rejectSelection(subject.id);
      return;
    }
    setState((draft) => {
      draft.addedPickId =
        next.length > draft.picks.length ? subject.id : undefined;
      draft.picks = next;
      draft.error = undefined;
    });
    rejection.clearRejection();
  };
  const save = async (event: SubmitEvent) => {
    event.preventDefault();
    if (state.mode !== "editing") return;
    const subjectIds = state.picks.map((subject) => subject.id);
    const [first, ...rest] = subjectIds;
    // Save is disabled for an empty draft; this narrows the tuple.
    if (first === undefined) return;
    const seconds = state.seconds;
    if (!isValidSendTime(seconds)) {
      setState((draft) => {
        draft.error = "Choose a valid send time.";
      });
      return;
    }
    setState((draft) => {
      draft.mode = "saving";
      draft.error = undefined;
    });
    try {
      await withApiClient((api) =>
        api.subscription.update({
          payload: {
            subjectIds: [first, ...rest],
            schedule: {
              _tag: "fixed_local_time",
              sendAtSecondsLocal: seconds,
            },
          },
        }),
      );
      props.onSaved();
      finishEdit(true);
    } catch {
      setState((draft) => {
        draft.mode = "editing";
        draft.error =
          "We couldn't save your changes. Your picks are still here; try again.";
      });
    }
  };

  return (
    <form
      class="dashboard-form"
      data-editing={isEditing() ? "true" : undefined}
      onSubmit={(event) => void save(event)}
    >
      <div class="dashboard-head">
        <DashboardHeading />
        <button
          ref={editButton}
          class="btn btn-secondary dashboard-edit"
          type="button"
          disabled={isEditing()}
          aria-hidden={isEditing() ? "true" : undefined}
          onClick={beginEdit}
        >
          Edit
        </button>
      </div>
      <div class="dashboard-lede-row">
        <SendTimeSentence
          savedTimes={savedTimes()}
          editing={isEditing()}
          saving={isSaving()}
          seconds={state.seconds}
          onChange={(seconds) => {
            setState((draft) => {
              draft.seconds = seconds;
            });
          }}
        />
      </div>
      <p class="visually-hidden" aria-live="polite">
        {picks().length} of {capacity} picks selected
      </p>
      <Roster
        subjects={picks()}
        addedPickId={state.addedPickId}
        capacity={capacity}
        editing={isEditing()}
        saving={isSaving()}
        onAdd={beginEdit}
        onRemove={toggle}
        focusedId={pinnedId() ?? hoveredId()}
        pinnedId={pinnedId()}
        onPreview={setHoveredId}
        onPin={(subject) => {
          setPinnedSubject(pinnedId() === subject.id ? undefined : subject);
        }}
      />

      <Show when={!isEditing()}>
        <Schedule
          rows={props.scheduleRows}
          previewId={hoveredId()}
          pinnedSubject={pinnedSubject()}
        />
      </Show>

      <Show when={isEditing()}>
        <section class="dashboard-section" aria-labelledby="editor-heading">
          {/* Kept for screen readers; beginEdit moves focus here. */}
          <h2
            id="editor-heading"
            class="visually-hidden"
            ref={editorTitle}
            tabindex={-1}
          >
            Make your picks
          </h2>
          <fieldset
            class="dashboard-picker"
            disabled={isSaving()}
            data-full={state.picks.length >= capacity ? "true" : undefined}
          >
            <CatalogPicker
              subjects={props.subjects}
              selected={new Set(state.picks.map((subject) => subject.id))}
              rejectedSelectionId={rejection.rejectedSelectionId()}
              onToggle={toggle}
            />
          </fieldset>
          <Show when={rejection.rejectionMessage()}>
            {(value) => (
              <div class="app-toast" role="status">
                {value()}
              </div>
            )}
          </Show>
        </section>
        <div class="dashboard-actions">
          <div class="dashboard-actions-inner">
            <button
              class="btn btn-secondary"
              type="button"
              disabled={isSaving()}
              onClick={() => {
                finishEdit(false);
              }}
            >
              Cancel
            </button>
            <button
              class="btn btn-primary"
              type="submit"
              disabled={isSaving() || isEmptyDraft()}
              data-unavailable={isEmptyDraft() ? "true" : undefined}
            >
              {isSaving() ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </Show>

      <Show when={state.message}>
        {(value) => (
          <p class="form-hint dashboard-feedback" role="status">
            {value()}
          </p>
        )}
      </Show>

      <Show when={state.error}>
        {(value) => (
          <div class="app-toast" role="alert">
            {value()}
          </div>
        )}
      </Show>
    </form>
  );
}

// Shared by the form and its load-error state.
export function DashboardHeading() {
  return (
    <h1 id="dashboard-title" class="dashboard-title">
      Welcome back.
    </h1>
  );
}
