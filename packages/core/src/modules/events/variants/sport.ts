import { Match } from "effect";

import type { SportLeagueId } from "../../subjects/variants/sport.schema.js";
import type { SportParticipant } from "../participants/variants/sport.schema.js";

type SubjectSide<Participant> = {
  readonly leading: Participant;
  readonly trailing: Participant;
};

const normalize = (value: string) => value.trim().toLowerCase();

export const sportsSubjectSide = <
  Participant extends { readonly details: SportParticipant },
>(
  home: Participant,
  away: Participant,
  subjectDisplay: string,
): SubjectSide<Participant> | undefined => {
  const target = normalize(subjectDisplay);
  const isHome = normalize(home.details.title) === target;
  const isAway = normalize(away.details.title) === target;

  if (!isHome && !isAway) return undefined;

  return isHome
    ? { leading: home, trailing: away }
    : { leading: away, trailing: home };
};

export const getSeparatorByLeague = (
  leagueId: SportLeagueId,
  leadingRole: SportParticipant["role"] | undefined,
) =>
  Match.value({ leagueId, leadingRole }).pipe(
    Match.when({ leagueId: "cdl" }, () => "vs" as const),
    Match.when({ leadingRole: "away" }, () => "@" as const),
    Match.orElse(() => "vs" as const),
  );
