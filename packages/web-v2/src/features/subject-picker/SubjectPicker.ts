import { exactOptional } from "@dtpt/core/lib/utils";
import { Subject } from "@dtpt/core/modules/subjects/schema";
import { Schema } from "effect";
import { UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";
import { Tabs } from "effect/ui/kit/Tabs";

import {
  conferenceLabels,
  getCollegeGroups,
  getCollegeTeams,
  isCollegeTeam,
  topRankedGroup,
} from "../../lib/catalog/college.js";
import { leagues as catalogLeagues } from "../../lib/catalog/index.js";
import { getSportsLogo, getTeams } from "../../lib/catalog/sports/index.js";
import { ComingSoon } from "../../ui/ComingSoon.js";
import { PickerEvents, PickerSelection, UfcPicker } from "./UfcPicker.js";

const Message = UiSchema.TaggedEnum({
  SelectedLeague: { value: Schema.String },
  SelectedGroup: { league: Schema.NullOr(Schema.String), value: Schema.String },
  Toggled: { subject: Subject },
});

export const SubjectPicker = Html.component({
  name: "SubjectPicker",
  props: Schema.Struct({
    ...PickerSelection,
    errorId: Schema.optionalKey(Schema.String),
  }),
  model: Schema.Struct({
    league: Schema.NullOr(Schema.String),
    group: Schema.NullOr(Schema.String),
  }),
  message: Message,
  events: PickerEvents,
  slots: ["summary"],
  restore: false,
}).make({
  init: () => ({ league: null, group: null }),
  update: {
    SelectedLeague: ($, { value }) => $.evolve({ league: value, group: null }),
    SelectedGroup: ($, { league, value }) => $.evolve({ league, group: value }),
    Toggled: ($, { subject }) => $.emit(PickerEvents.Toggled({ subject })),
  },
  view: (h, model) => {
    const { subjects, selected, rejectedSelectionId, errorId } = h.props;
    const selectedIds = new Set(selected);
    const leagues = catalogLeagues.filter((league) =>
      subjects.some((subject) => subject.details.league.id === league.id),
    );
    const activeLeague = leagues.some((league) => league.id === model.league)
      ? model.league
      : (leagues[0]?.id ?? null);
    const leagueTeams = getTeams(subjects).filter(
      (team) => team.details.league.id === activeLeague,
    );
    const collegeTeams = leagueTeams.filter(isCollegeTeam);
    const collegeGroups =
      collegeTeams.length === 0
        ? undefined
        : getCollegeGroups(collegeTeams, conferenceLabels);
    const availableGroups = [
      ...(collegeGroups?.ranked ? [topRankedGroup] : []),
      ...(collegeGroups?.conferences.map(({ id }) => id) ?? []),
    ];
    const activeGroup =
      activeLeague === model.league &&
      model.group !== null &&
      availableGroups.includes(model.group)
        ? model.group
        : (availableGroups[0] ?? null);
    const visibleTeams =
      activeGroup === null
        ? leagueTeams
        : getCollegeTeams(collegeTeams, activeGroup);

    return Tabs(h, {
      props: {
        value: activeLeague,
        tabs: leagues.map(({ id }) => ({ value: id })),
      },
      onEmit: { Selected: ({ value }) => Message.SelectedLeague({ value }) },
      view: (tabs) => {
        const header = h.fieldset.class("form-section").children(
          h.legend.class("visually-hidden").children("League"),
          h.div.class("picker-header").children(
            tabs
              .list(h.div.class("league-row").attr("aria-label", "League"))
              .children(
                leagues.map(({ id, label }) =>
                  tabs
                    .tab({ element: h.button.class("league-pill"), value: id })
                    .children(label),
                ),
                ComingSoon(h, {
                  key: "epl",
                  props: { class: "league-pill" },
                  slots: { label: "EPL" },
                }),
              ),
            collegeGroups === undefined
              ? undefined
              : h.select
                  .class("group-select")
                  .attr("aria-label", "Teams")
                  .value(activeGroup ?? "")
                  .on("change", ({ value }) =>
                    Message.SelectedGroup({ league: activeLeague, value }),
                  )
                  .children(
                    collegeGroups.ranked
                      ? h.option
                          .attr("value", topRankedGroup)
                          .children("Top 25")
                      : undefined,
                    h.optgroup
                      .attr("label", "Conferences")
                      .children(
                        collegeGroups.conferences.map(({ id, label }) =>
                          h.option.key(id).attr("value", id).children(label),
                        ),
                      ),
                  ),
          ),
        );
        const picks = h.fieldset
          .class("form-section team-grids")
          .attr("aria-describedby", errorId)
          .children(
            h.legend.class("visually-hidden").children("Picks"),
            activeLeague === "ufc"
              ? UfcPicker(h, {
                  key: "ufc",
                  props: {
                    subjects,
                    selected,
                    ...exactOptional(rejectedSelectionId, (id) => ({
                      rejectedSelectionId: id,
                    })),
                  },
                  onEmit: { Toggled: Message.Toggled },
                })
              : [
                  activeGroup === null
                    ? undefined
                    : h.p
                        .class("visually-hidden")
                        .attr("aria-live", "polite")
                        .children(`${String(visibleTeams.length)} teams`),
                  h.div.class("team-grid").children(
                    visibleTeams.map((team) => {
                      const rank =
                        activeGroup === topRankedGroup && isCollegeTeam(team)
                          ? team.details.league.apRank
                          : null;
                      return h.button
                        .key(team.id)
                        .class("team-card")
                        .attrs({
                          type: "button",
                          "aria-pressed": selectedIds.has(team.id)
                            ? "true"
                            : "false",
                          "data-rejected":
                            rejectedSelectionId === team.id
                              ? "true"
                              : undefined,
                        })
                        .on("click", Message.Toggled({ subject: team }))
                        .children(
                          rank === null
                            ? undefined
                            : h.span
                                .class("team-rank")
                                .children(
                                  h.span
                                    .class("visually-hidden")
                                    .children("Rank "),
                                  String(rank),
                                ),
                          h.span
                            .class("team-glyph")
                            .attr("aria-hidden", "true")
                            .children(getSportsLogo(team.details)),
                          h.span
                            .class("team-abbr")
                            .children(team.details.abbreviation),
                          h.span
                            .class("team-name")
                            .children(team.details.display),
                        );
                    }),
                  ),
                ],
          );
        const panel =
          activeLeague === null
            ? picks
            : tabs
                .panel({ element: h.div, value: activeLeague })
                ?.attr("tabindex", "-1")
                .children(picks);

        return tabs
          .root(h.div.attr("style", "display: contents"))
          .children(header, h.slots.summary, panel);
      },
    });
  },
});
