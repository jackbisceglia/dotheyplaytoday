import { cdlCollection } from "../sports/cdl/index.js";
import { nbaCollection } from "../sports/nba/index.js";
import { nflCollection } from "../sports/nfl/index.js";
import { mlbCollection } from "../sports/mlb/index.js";
import { nhlCollection } from "../sports/nhl/index.js";
import { ncaafCollection } from "../sports/ncaaf/index.js";
import { ncaamCollection } from "../sports/ncaam/index.js";

import { ufcCollection } from "../mma/ufc/index.js";

export const SeedCollections = [
  nbaCollection,
  nflCollection,
  mlbCollection,
  nhlCollection,
  ufcCollection,
  ncaamCollection,
  ncaafCollection,
  cdlCollection,
] as const;
