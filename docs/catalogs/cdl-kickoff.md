# Call of Duty League Kickoff Classic

The 2027 season opens with an online Pro-Am on December 4–13, 2026.
The catalog includes all 12 franchises from the [official team directory](https://www.callofdutyleague.com/en-us/teams)
and the eight opening matches with named opponents and scheduled times in the
[official schedule](https://www.callofdutyleague.com/en-us/schedule?tab=entire-season)
on December 3. The league describes the format in its
[season announcement](https://www.callofdutyleague.com/en-us/news/2027-season-announcement).

| December 4 ET | Matches |
| --- | --- |
| 2:00 PM | Miami Heretics vs Houston Empire, Paris Gentle Mates vs Huntsmen |
| 3:30 PM | Cloud9 New York vs M80 Boston, Toronto KOI vs Gentle Pink |
| 5:00 PM | Riyadh Falcons vs Vancouver Surge, OpTic Texas vs OMiT Brooklyn |
| 6:30 PM | Los Angeles Thieves vs Carolina Royal Ravens, FaZe Vegas vs Gentle Green |

Challengers teams appear as opponents. Subscription choices cover the 12 CDL franchises.
The official schedule supplies the participant names and UTC timestamps, including
Houston Empire, Gentle Pink, and Gentle Green, where a secondary listing differed.

## Refresh as rounds resolve

1. Check the league schedule after each round. Add a row to CDL's `events.ts`
   when both opponents and the scheduled match start are published. Withhold TBD
   slots and broadcast windows that lack a match start.
2. Use the official match ID and UTC start. Keep the existing ID when a match
   moves. Match franchise display names in `subjects.ts` exactly so both
   subscribed sides get the event through their feeds.
3. Set the optional event name in the schedule row, such as
   `CDL Kickoff Minor`. The dashboard and emails show this when present.
   An event can use a more specific name once a round is confirmed. Leave it
   absent for matches that do not need event context.
4. Bump `revision` (`YYYY-MM-DD.N` with a positive suffix) in
   `packages/data/src/sports/cdl/index.ts` and run validation. Because
   `SeedProduction` remains a single whole-catalog transaction, bumping CDL's
   revision triggers a full checked-in catalog import on the next production
   deploy (whole-catalog opt-in caveat). For a cancellation or opponent
   correction, account for existing event and feed rows. The catalog import
   upserts events and adds feed edges, and removing a source row alone leaves
   previously imported rows in place.

The dashboard groups sports events by league, start time, and normalized
participant names. A match shared by two picks appears once, and rematches at
different times appear separately. Each daily email lists all matches
available for that subscription's local day at send time. Matches added after
the daily send appear on the dashboard after refresh. Weekly digests include
matches available when the job runs and inside its upcoming date window. The daily job suppresses a second message for that
subscription on the same local day.
