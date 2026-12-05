import { Schema } from "effect";
import { AsyncResult } from "effect/reactivity";
import { Command, UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";

import { GetEvents, RetryEvents } from "../../lib/queries/events.js";
import {
  GetPreferences,
  RetryPreferences,
} from "../../lib/queries/preferences.js";
import { GetSubjects, RetrySubjects } from "../../lib/queries/subjects.js";
import { HomeRoute } from "../../lib/routes.js";
import { Splash } from "../../ui/Splash.js";
import { DashboardHeading, EditPicks } from "./EditPicks.js";
import { scheduleRows } from "./rows.js";

const Message = UiSchema.TaggedEnum({ Retried: {} });

export const Dashboard = Html.component({
  name: "Dashboard",
  props: Schema.Struct({ route: HomeRoute }),
  model: Schema.Struct({}),
  message: Message,
  queries: {
    preferences: { query: GetPreferences, args: () => ({}) },
    events: { query: GetEvents, args: () => ({}) },
    subjects: { query: GetSubjects, args: () => ({}) },
  },
  restore: false,
}).make({
  init: () => ({}),
  update: {
    Retried: ($) =>
      $.run(
        RetryPreferences.make().pipe(Command.asNoop),
        RetryEvents.make().pipe(Command.asNoop),
        RetrySubjects.make().pipe(Command.asNoop),
      ),
  },
  view: (h) => {
    const { preferences, events, subjects } = h.queries;
    if (AsyncResult.isFailure(preferences) || AsyncResult.isFailure(events)) {
      return h.section
        .class("dashboard")
        .attr("aria-labelledby", "dashboard-title")
        .children(
          DashboardHeading(h),
          h.div
            .class("dashboard-load-error")
            .attr("role", "alert")
            .children(
              h.p
                .class("form-error")
                .children("We couldn't load your dashboard."),
              h.button
                .class("btn btn-secondary")
                .attr("type", "button")
                .on("click", Message.Retried())
                .children("Try again"),
            ),
        );
    }

    if (!AsyncResult.isSuccess(preferences) || !AsyncResult.isSuccess(events))
      return Splash(h);

    const rows = scheduleRows(
      events.value,
      preferences.value.user.timezone,
      AsyncResult.isSuccess(subjects) ? subjects.value : [],
    );
    return h.section
      .class("dashboard")
      .attr("aria-labelledby", "dashboard-title")
      .children(
        EditPicks(h, {
          key: "edit-picks",
          props: {
            route: h.props.route,
            preferences: preferences.value,
            subjects,
            rows,
          },
        }),
      );
  },
});
