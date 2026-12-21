# NCAAM maintenance December 21, 2026

Partial verification against main ab5a1805. No existing open same-league schedule PR. Screened 280 supported-team provider records December 21–January 3 Eastern. This is not independent verification of every unchanged record or full future/postseason completeness.

Added ESPN 401932059: Kent State at UTEP, December 21 19:00 Mountain = December 22 02:00 UTC, active. Official UTEP schedule explicitly names Kent State and 7 p.m. MT; ESPN agrees and timeValid=true. Both supported feeds derive automatically from participants. Preserve 158 subjects and all rankings.

Official evidence retrieved December 21, publication unspecified:
- https://utepminers.com/sports/mens-basketball/schedule
- https://kentstatesports.com/sports/mens-basketball/schedule
- https://sunbowl.org/events/weststar-don-haskins-sun-bowl-invitational

Consolation 401932058: Omaha–Howard December 21 17:00 Mountain (December 22 00:00Z) confirmed by UTEP and ESPN; excluded because neither participant is a supported subject. No bracket inference.

Withheld: Indiana State–Drake and San José State–Hawaii provider timeValid=false; do not replace existing confirmed time with placeholder. UC Irvine–Fresno State, Utah State–Westminster and VCU–Duquesne require further official reconciliation; retained current data. Later January additions and historical consolation completeness were not re-audited. Accessible research remains; this is a verified subset, not completed verification.

Raw responses and JSON ledger persist in git path ncaam-20261221. Per-game ledger below includes current/proposed tuples, status, validity and full provider URLs. Unchanged means provider screening only.

```json
[
  {
    "id": "401911060",
    "current": [
      "401911060",
      "2026-12-21T16:00:00Z",
      "Massachusetts Minutemen",
      "UMass Boston Beacons"
    ],
    "proposed": [
      "401911060",
      "2026-12-21T16:00Z",
      "Massachusetts Minutemen",
      "UMass Boston Beacons"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921726",
    "current": [
      "401921726",
      "2026-12-21T18:00:00Z",
      "Miami Hurricanes",
      "South Carolina Upstate Spartans"
    ],
    "proposed": [
      "401921726",
      "2026-12-21T18:00Z",
      "Miami Hurricanes",
      "South Carolina Upstate Spartans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920814",
    "current": [
      "401920814",
      "2026-12-21T19:00:00Z",
      "Texas A&M Aggies",
      "North Florida Ospreys"
    ],
    "proposed": [
      "401920814",
      "2026-12-21T19:00Z",
      "Texas A&M Aggies",
      "North Florida Ospreys"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919791",
    "current": [
      "401919791",
      "2026-12-21T19:00:00Z",
      "Notre Dame Fighting Irish",
      "Le Moyne Dolphins"
    ],
    "proposed": [
      "401919791",
      "2026-12-21T19:00Z",
      "Notre Dame Fighting Irish",
      "Le Moyne Dolphins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401928628",
    "current": [
      "401928628",
      "2026-12-21T20:00:00Z",
      "Missouri State Bears",
      "UIC Flames"
    ],
    "proposed": [
      "401928628",
      "2026-12-21T20:00Z",
      "Missouri State Bears",
      "UIC Flames"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919027",
    "current": [
      "401919027",
      "2026-12-21T20:00:00Z",
      "UAB Blazers",
      "UNC Asheville Bulldogs"
    ],
    "proposed": [
      "401919027",
      "2026-12-21T20:00Z",
      "UAB Blazers",
      "UNC Asheville Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911343",
    "current": [
      "401911343",
      "2026-12-21T20:00:00Z",
      "Air Force Falcons",
      "Eastern Kentucky Colonels"
    ],
    "proposed": [
      "401911343",
      "2026-12-21T20:00Z",
      "Air Force Falcons",
      "Eastern Kentucky Colonels"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909757",
    "current": [
      "401909757",
      "2026-12-21T20:00:00Z",
      "Baylor Bears",
      "College of the Ozarks Bobcats"
    ],
    "proposed": [
      "401909757",
      "2026-12-21T20:00Z",
      "Baylor Bears",
      "Ozarks (MO) Bobcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "retain consistent existing participant name",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925735",
    "current": [
      "401925735",
      "2026-12-21T21:00:00Z",
      "Michigan Wolverines",
      "Detroit Mercy Titans"
    ],
    "proposed": [
      "401925735",
      "2026-12-21T21:00Z",
      "Michigan Wolverines",
      "Detroit Mercy Titans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917677",
    "current": [
      "401917677",
      "2026-12-21T21:00:00Z",
      "San Francisco Dons",
      "Tulsa Golden Hurricane"
    ],
    "proposed": [
      "401917677",
      "2026-12-21T21:00Z",
      "San Francisco Dons",
      "Tulsa Golden Hurricane"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921829",
    "current": [
      "401921829",
      "2026-12-21T22:00:00Z",
      "Vanderbilt Commodores",
      "Milwaukee Panthers"
    ],
    "proposed": [
      "401921829",
      "2026-12-21T22:00Z",
      "Vanderbilt Commodores",
      "Milwaukee Panthers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917583",
    "current": [
      "401917583",
      "2026-12-21T22:30:00Z",
      "Boise State Broncos",
      "Santa Clara Broncos"
    ],
    "proposed": [
      "401917583",
      "2026-12-21T22:30Z",
      "Boise State Broncos",
      "Santa Clara Broncos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920408",
    "current": [
      "401920408",
      "2026-12-21T23:00:00Z",
      "Virginia Tech Hokies",
      "VMI Keydets"
    ],
    "proposed": [
      "401920408",
      "2026-12-21T23:00Z",
      "Virginia Tech Hokies",
      "VMI Keydets"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920347",
    "current": [
      "401920347",
      "2026-12-21T23:00:00Z",
      "Purdue Boilermakers",
      "California Baptist Lancers"
    ],
    "proposed": [
      "401920347",
      "2026-12-21T23:00Z",
      "Purdue Boilermakers",
      "California Baptist Lancers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909781",
    "current": [
      "401909781",
      "2026-12-21T23:00:00Z",
      "Iowa State Cyclones",
      "Northern Arizona Lumberjacks"
    ],
    "proposed": [
      "401909781",
      "2026-12-21T23:00Z",
      "Iowa State Cyclones",
      "Northern Arizona Lumberjacks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911216",
    "current": [
      "401911216",
      "2026-12-21T23:30:00Z",
      "George Washington Revolutionaries",
      "Utah State Aggies"
    ],
    "proposed": [
      "401911216",
      "2026-12-21T23:30Z",
      "George Washington Revolutionaries",
      "Utah State Aggies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920950",
    "current": [
      "401920950",
      "2026-12-21T23:30:00Z",
      "Eastern Michigan Eagles",
      "Grace Christian Tigers"
    ],
    "proposed": [
      "401920950",
      "2026-12-21T23:30Z",
      "Eastern Michigan Eagles",
      "Grace Christian Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909692",
    "current": [
      "401909692",
      "2026-12-22T00:00:00Z",
      "Duke Blue Devils",
      "Texas Tech Red Raiders"
    ],
    "proposed": [
      "401909692",
      "2026-12-22T00:00Z",
      "Duke Blue Devils",
      "Texas Tech Red Raiders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906777",
    "current": [
      "401906777",
      "2026-12-22T00:00:00Z",
      "Florida Gators",
      "Florida A&M Rattlers"
    ],
    "proposed": [
      "401906777",
      "2026-12-22T00:00Z",
      "Florida Gators",
      "Florida A&M Rattlers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921771",
    "current": [
      "401921771",
      "2026-12-22T00:00:00Z",
      "West Virginia Mountaineers",
      "South Carolina State Bulldogs"
    ],
    "proposed": [
      "401921771",
      "2026-12-22T00:00Z",
      "West Virginia Mountaineers",
      "South Carolina State Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401924863",
    "current": [
      "401924863",
      "2026-12-22T00:00:00Z",
      "Pepperdine Waves",
      "Quinnipiac Bobcats"
    ],
    "proposed": [
      "401924863",
      "2026-12-22T00:00Z",
      "Pepperdine Waves",
      "Quinnipiac Bobcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922518",
    "current": [
      "401922518",
      "2026-12-22T00:00:00Z",
      "Northern Iowa Panthers",
      "Bradley Braves"
    ],
    "proposed": [
      "401922518",
      "2026-12-22T00:00Z",
      "Northern Iowa Panthers",
      "Bradley Braves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919038",
    "current": [
      "401919038",
      "2026-12-22T00:00:00Z",
      "Wichita State Shockers",
      "Jacksonville State Gamecocks"
    ],
    "proposed": [
      "401919038",
      "2026-12-22T00:00Z",
      "Wichita State Shockers",
      "Jacksonville State Gamecocks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911247",
    "current": [
      "401911247",
      "2026-12-22T00:00:00Z",
      "Richmond Spiders",
      "Lafayette Leopards"
    ],
    "proposed": [
      "401911247",
      "2026-12-22T00:00Z",
      "Richmond Spiders",
      "Lafayette Leopards"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909715",
    "current": [
      "401909715",
      "2026-12-22T00:00:00Z",
      "Pittsburgh Panthers",
      "Cleveland State Vikings"
    ],
    "proposed": [
      "401909715",
      "2026-12-22T00:00Z",
      "Pittsburgh Panthers",
      "Cleveland State Vikings"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906767",
    "current": [
      "401906767",
      "2026-12-22T00:00:00Z",
      "Iowa Hawkeyes",
      "Alabama Crimson Tide"
    ],
    "proposed": [
      "401906767",
      "2026-12-22T00:00Z",
      "Iowa Hawkeyes",
      "Alabama Crimson Tide"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906874",
    "current": [
      "401906874",
      "2026-12-22T01:00:00Z",
      "Texas Longhorns",
      "Prairie View A&M Panthers"
    ],
    "proposed": [
      "401906874",
      "2026-12-22T01:00Z",
      "Texas Longhorns",
      "Prairie View A&M Panthers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929194",
    "current": [
      "401929194",
      "2026-12-22T01:00:00Z",
      "Oregon State Beavers",
      "New Mexico Lobos"
    ],
    "proposed": [
      "401929194",
      "2026-12-22T01:00Z",
      "Oregon State Beavers",
      "New Mexico Lobos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401913103",
    "current": [
      "401913103",
      "2026-12-22T01:00:00Z",
      "North Carolina Tar Heels",
      "The Citadel Bulldogs"
    ],
    "proposed": [
      "401913103",
      "2026-12-22T01:00Z",
      "North Carolina Tar Heels",
      "The Citadel Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909805",
    "current": [
      "401909805",
      "2026-12-22T01:00:00Z",
      "Kansas State Wildcats",
      "Lindenwood Lions"
    ],
    "proposed": [
      "401909805",
      "2026-12-22T01:00Z",
      "Kansas State Wildcats",
      "Lindenwood Lions"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909748",
    "current": [
      "401909748",
      "2026-12-22T02:00:00Z",
      "Arizona Wildcats",
      "Northern Illinois Huskies"
    ],
    "proposed": [
      "401909748",
      "2026-12-22T02:00Z",
      "Arizona Wildcats",
      "Northern Illinois Huskies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401932059",
    "current": null,
    "proposed": [
      "401932059",
      "2026-12-22T02:00Z",
      "UTEP Miners",
      "Kent State Golden Flashes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "verified addition",
    "official": "https://utepminers.com/sports/mens-basketball/schedule",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922517",
    "current": [
      "401922517",
      "2026-12-22T02:00:00Z",
      "Illinois State Redbirds",
      "Belmont Bruins"
    ],
    "proposed": [
      "401922517",
      "2026-12-22T02:00Z",
      "Illinois State Redbirds",
      "Belmont Bruins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918985",
    "current": [
      "401918985",
      "2026-12-21T21:00:00Z",
      "East Carolina Pirates",
      "Virginia Lynchburg Dragons"
    ],
    "proposed": [
      "401918985",
      "2026-12-21T21:00Z",
      "East Carolina Pirates",
      "Virginia Lynchburg Dragons"
    ],
    "status": "STATUS_CANCELED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261221&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919013",
    "current": [
      "401919013",
      "2026-12-22T17:00:00Z",
      "Tulane Green Wave",
      "Western Kentucky Hilltoppers"
    ],
    "proposed": [
      "401919013",
      "2026-12-22T17:00Z",
      "Tulane Green Wave",
      "Western Kentucky Hilltoppers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929623",
    "current": [
      "401929623",
      "2026-12-22T18:00:00Z",
      "UTSA Roadrunners",
      "Huston Tillotson Rams"
    ],
    "proposed": [
      "401929623",
      "2026-12-22T18:00Z",
      "UTSA Roadrunners",
      "Huston Tillotson Rams"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921807",
    "current": [
      "401921807",
      "2026-12-22T18:00:00Z",
      "Kentucky Wildcats",
      "Sacred Heart Pioneers"
    ],
    "proposed": [
      "401921807",
      "2026-12-22T18:00Z",
      "Kentucky Wildcats",
      "Sacred Heart Pioneers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921759",
    "current": [
      "401921759",
      "2026-12-22T18:00:00Z",
      "UCF Knights",
      "Towson Tigers"
    ],
    "proposed": [
      "401921759",
      "2026-12-22T18:00Z",
      "UCF Knights",
      "Towson Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918965",
    "current": [
      "401918965",
      "2026-12-22T18:00:00Z",
      "NC State Wolfpack",
      "Alabama A&M Bulldogs"
    ],
    "proposed": [
      "401918965",
      "2026-12-22T18:00Z",
      "NC State Wolfpack",
      "Alabama A&M Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925836",
    "current": [
      "401925836",
      "2026-12-22T19:00:00Z",
      "North Texas Mean Green",
      "Southwest Mustangs"
    ],
    "proposed": [
      "401925836",
      "2026-12-22T19:00Z",
      "North Texas Mean Green",
      "Southwest Mustangs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925778",
    "current": [
      "401925778",
      "2026-12-22T19:00:00Z",
      "Davidson Wildcats",
      "UT Martin Skyhawks"
    ],
    "proposed": [
      "401925778",
      "2026-12-22T19:00Z",
      "Davidson Wildcats",
      "UT Martin Skyhawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921103",
    "current": [
      "401921103",
      "2026-12-22T19:00:00Z",
      "Rice Owls",
      "Texas Southern Tigers"
    ],
    "proposed": [
      "401921103",
      "2026-12-22T19:00Z",
      "Rice Owls",
      "Texas Southern Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918082",
    "current": [
      "401918082",
      "2026-12-22T19:00:00Z",
      "Clemson Tigers",
      "Colgate Raiders"
    ],
    "proposed": [
      "401918082",
      "2026-12-22T19:00Z",
      "Clemson Tigers",
      "Colgate Raiders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911061",
    "current": [
      "401911061",
      "2026-12-22T19:00:00Z",
      "Bowling Green Falcons",
      "Cornerstone CORNERSTNE"
    ],
    "proposed": [
      "401911061",
      "2026-12-22T19:00Z",
      "Bowling Green Falcons",
      "Cornerstone CORNERSTNE"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909769",
    "current": [
      "401909769",
      "2026-12-22T20:00:00Z",
      "Colorado Buffaloes",
      "North Dakota Fighting Hawks"
    ],
    "proposed": [
      "401909769",
      "2026-12-22T20:00Z",
      "Colorado Buffaloes",
      "North Dakota Fighting Hawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401926139",
    "current": [
      "401926139",
      "2026-12-22T21:00:00Z",
      "UCLA Bruins",
      "UC Riverside Highlanders"
    ],
    "proposed": [
      "401926139",
      "2026-12-22T21:00Z",
      "UCLA Bruins",
      "UC Riverside Highlanders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929376",
    "current": [
      "401929376",
      "2026-12-22T21:00:00Z",
      "Ole Miss Rebels",
      "Southern Miss Golden Eagles"
    ],
    "proposed": [
      "401929376",
      "2026-12-22T21:00Z",
      "Ole Miss Rebels",
      "Southern Miss Golden Eagles"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921823",
    "current": [
      "401921823",
      "2026-12-22T21:00:00Z",
      "South Carolina Gamecocks",
      "North Carolina Central Eagles"
    ],
    "proposed": [
      "401921823",
      "2026-12-22T21:00Z",
      "South Carolina Gamecocks",
      "North Carolina Central Eagles"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917584",
    "current": [
      "401917584",
      "2026-12-22T21:00:00Z",
      "San Diego Toreros",
      "Cal State Bakersfield Roadrunners"
    ],
    "proposed": [
      "401917584",
      "2026-12-22T21:00Z",
      "San Diego Toreros",
      "Cal State Bakersfield Roadrunners"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401916323",
    "current": [
      "401916323",
      "2026-12-22T21:00:00Z",
      "Ohio State Buckeyes",
      "Mississippi Valley State Delta Devils"
    ],
    "proposed": [
      "401916323",
      "2026-12-22T21:00Z",
      "Ohio State Buckeyes",
      "Mississippi Valley State Delta Devils"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909736",
    "current": [
      "401909736",
      "2026-12-22T21:00:00Z",
      "Wake Forest Demon Deacons",
      "Presbyterian Blue Hose"
    ],
    "proposed": [
      "401909736",
      "2026-12-22T21:00Z",
      "Wake Forest Demon Deacons",
      "Presbyterian Blue Hose"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909724",
    "current": [
      "401909724",
      "2026-12-22T21:00:00Z",
      "Syracuse Orange",
      "Binghamton Bearcats"
    ],
    "proposed": [
      "401909724",
      "2026-12-22T21:00Z",
      "Syracuse Orange",
      "Binghamton Bearcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917587",
    "current": [
      "401917587",
      "2026-12-22T22:00:00Z",
      "Long Beach State Beach",
      "Portland Pilots"
    ],
    "proposed": [
      "401917587",
      "2026-12-22T22:00Z",
      "Long Beach State Beach",
      "Portland Pilots"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925759",
    "current": [
      "401925759",
      "2026-12-22T23:00:00Z",
      "Michigan State Spartans",
      "Oakland Golden Grizzlies"
    ],
    "proposed": [
      "401925759",
      "2026-12-22T23:00Z",
      "Michigan State Spartans",
      "Oakland Golden Grizzlies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921813",
    "current": [
      "401921813",
      "2026-12-22T23:00:00Z",
      "LSU Tigers",
      "Louisiana Ragin' Cajuns"
    ],
    "proposed": [
      "401921813",
      "2026-12-22T23:00Z",
      "LSU Tigers",
      "Louisiana Ragin' Cajuns"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909794",
    "current": [
      "401909794",
      "2026-12-22T23:00:00Z",
      "Kansas Jayhawks",
      "Indiana State Sycamores"
    ],
    "proposed": [
      "401909794",
      "2026-12-22T23:00Z",
      "Kansas Jayhawks",
      "Indiana State Sycamores"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921164",
    "current": [
      "401921164",
      "2026-12-22T23:00:00Z",
      "Charlotte 49ers",
      "North Carolina A&T Aggies"
    ],
    "proposed": [
      "401921164",
      "2026-12-22T23:00Z",
      "Charlotte 49ers",
      "North Carolina A&T Aggies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919814",
    "current": [
      "401919814",
      "2026-12-22T23:00:00Z",
      "San Diego State Aztecs",
      "Long Island University Sharks"
    ],
    "proposed": [
      "401919814",
      "2026-12-22T23:00Z",
      "San Diego State Aztecs",
      "Long Island University Sharks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918063",
    "current": [
      "401918063",
      "2026-12-22T23:00:00Z",
      "California Golden Bears",
      "Northeastern Huskies"
    ],
    "proposed": [
      "401918063",
      "2026-12-22T23:00Z",
      "California Golden Bears",
      "Northeastern Huskies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917588",
    "current": [
      "401917588",
      "2026-12-22T23:00:00Z",
      "Loyola Marymount Lions",
      "Wyoming Cowboys"
    ],
    "proposed": [
      "401917588",
      "2026-12-22T23:00Z",
      "Loyola Marymount Lions",
      "Wyoming Cowboys"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911062",
    "current": [
      "401911062",
      "2026-12-22T23:00:00Z",
      "Rhode Island Rams",
      "Buffalo Bulls"
    ],
    "proposed": [
      "401911062",
      "2026-12-22T23:00Z",
      "Rhode Island Rams",
      "Buffalo Bulls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909704",
    "current": [
      "401909704",
      "2026-12-22T23:00:00Z",
      "Florida State Seminoles",
      "Bethune-Cookman Wildcats"
    ],
    "proposed": [
      "401909704",
      "2026-12-22T23:00Z",
      "Florida State Seminoles",
      "Bethune-Cookman Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920575",
    "current": [
      "401920575",
      "2026-12-22T23:30:00Z",
      "Villanova Wildcats",
      "Providence Friars"
    ],
    "proposed": [
      "401920575",
      "2026-12-22T23:30Z",
      "Villanova Wildcats",
      "Providence Friars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401916295",
    "current": [
      "401916295",
      "2026-12-23T00:00:00Z",
      "Indiana Hoosiers",
      "Fairleigh Dickinson Knights"
    ],
    "proposed": [
      "401916295",
      "2026-12-23T00:00Z",
      "Indiana Hoosiers",
      "Fairleigh Dickinson Knights"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401928355",
    "current": [
      "401928355",
      "2026-12-23T00:00:00Z",
      "Fresno State Bulldogs",
      "UC Santa Barbara Gauchos"
    ],
    "proposed": [
      "401928355",
      "2026-12-23T00:00Z",
      "Fresno State Bulldogs",
      "UC Santa Barbara Gauchos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401924740",
    "current": [
      "401924740",
      "2026-12-23T00:00:00Z",
      "Princeton Tigers",
      "Temple Owls"
    ],
    "proposed": [
      "401924740",
      "2026-12-23T00:00Z",
      "Princeton Tigers",
      "Temple Owls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922519",
    "current": [
      "401922519",
      "2026-12-23T00:00:00Z",
      "Drake Bulldogs",
      "Southern Illinois Salukis"
    ],
    "proposed": [
      "401922519",
      "2026-12-23T00:00Z",
      "Drake Bulldogs",
      "Southern Illinois Salukis"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921751",
    "current": [
      "401921751",
      "2026-12-23T00:00:00Z",
      "Cincinnati Bearcats",
      "Marist Red Foxes"
    ],
    "proposed": [
      "401921751",
      "2026-12-23T00:00Z",
      "Cincinnati Bearcats",
      "Marist Red Foxes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920314",
    "current": [
      "401920314",
      "2026-12-23T00:00:00Z",
      "Georgia Tech Yellow Jackets",
      "Longwood Lancers"
    ],
    "proposed": [
      "401920314",
      "2026-12-23T00:00Z",
      "Georgia Tech Yellow Jackets",
      "Longwood Lancers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920208",
    "current": [
      "401920208",
      "2026-12-23T00:00:00Z",
      "VCU Rams",
      "Morgan State Bears"
    ],
    "proposed": [
      "401920208",
      "2026-12-23T00:00Z",
      "VCU Rams",
      "Morgan State Bears"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920082",
    "current": [
      "401920082",
      "2026-12-23T00:00:00Z",
      "George Mason Patriots",
      "Bryant Bulldogs"
    ],
    "proposed": [
      "401920082",
      "2026-12-23T00:00Z",
      "George Mason Patriots",
      "Bryant Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919000",
    "current": [
      "401919000",
      "2026-12-23T00:00:00Z",
      "Charleston Cougars",
      "South Florida Bulls"
    ],
    "proposed": [
      "401919000",
      "2026-12-23T00:00Z",
      "Charleston Cougars",
      "South Florida Bulls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917179",
    "current": [
      "401917179",
      "2026-12-23T00:00:00Z",
      "Penn State Nittany Lions",
      "Saint Joseph's Hawks"
    ],
    "proposed": [
      "401917179",
      "2026-12-23T00:00Z",
      "Penn State Nittany Lions",
      "Saint Joseph's Hawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911064",
    "current": [
      "401911064",
      "2026-12-23T00:00:00Z",
      "Miami (OH) RedHawks",
      "Wright State Raiders"
    ],
    "proposed": [
      "401911064",
      "2026-12-23T00:00Z",
      "Miami (OH) RedHawks",
      "Wright State Raiders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911063",
    "current": [
      "401911063",
      "2026-12-23T00:00:00Z",
      "Arkansas Razorbacks",
      "Central Michigan Chippewas"
    ],
    "proposed": [
      "401911063",
      "2026-12-23T00:00Z",
      "Arkansas Razorbacks",
      "Central Michigan Chippewas"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909561",
    "current": [
      "401909561",
      "2026-12-23T00:00:00Z",
      "Boston College Eagles",
      "Stonehill Skyhawks"
    ],
    "proposed": [
      "401909561",
      "2026-12-23T00:00Z",
      "Boston College Eagles",
      "Stonehill Skyhawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920898",
    "current": [
      "401920898",
      "2026-12-23T01:00:00Z",
      "Wisconsin Badgers",
      "Purdue Fort Wayne Mastodons"
    ],
    "proposed": [
      "401920898",
      "2026-12-23T01:00Z",
      "Wisconsin Badgers",
      "Purdue Fort Wayne Mastodons"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920854",
    "current": [
      "401920854",
      "2026-12-23T01:00:00Z",
      "Stanford Cardinal",
      "St. Thomas Tommies"
    ],
    "proposed": [
      "401920854",
      "2026-12-23T01:00Z",
      "Stanford Cardinal",
      "St. Thomas Tommies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919742",
    "current": [
      "401919742",
      "2026-12-23T01:00:00Z",
      "Missouri Tigers",
      "Chicago State Cougars"
    ],
    "proposed": [
      "401919742",
      "2026-12-23T01:00Z",
      "Missouri Tigers",
      "Chicago State Cougars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919054",
    "current": [
      "401919054",
      "2026-12-23T01:00:00Z",
      "TCU Horned Frogs",
      "Houston Christian Huskies"
    ],
    "proposed": [
      "401919054",
      "2026-12-23T01:00Z",
      "TCU Horned Frogs",
      "Houston Christian Huskies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918990",
    "current": [
      "401918990",
      "2026-12-23T01:00:00Z",
      "Memphis Tigers",
      "Little Rock Trojans"
    ],
    "proposed": [
      "401918990",
      "2026-12-23T01:00Z",
      "Memphis Tigers",
      "Little Rock Trojans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911354",
    "current": [
      "401911354",
      "2026-12-23T01:00:00Z",
      "Grand Canyon Lopes",
      "UMBC Retrievers"
    ],
    "proposed": [
      "401911354",
      "2026-12-23T01:00Z",
      "Grand Canyon Lopes",
      "UMBC Retrievers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909511",
    "current": [
      "401909511",
      "2026-12-23T01:00:00Z",
      "DePaul Blue Demons",
      "Canisius Golden Griffins"
    ],
    "proposed": [
      "401909511",
      "2026-12-23T01:00Z",
      "DePaul Blue Demons",
      "Canisius Golden Griffins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920804",
    "current": [
      "401920804",
      "2026-12-23T01:30:00Z",
      "Auburn Tigers",
      "Lehigh Mountain Hawks"
    ],
    "proposed": [
      "401920804",
      "2026-12-23T01:30Z",
      "Auburn Tigers",
      "Lehigh Mountain Hawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920574",
    "current": [
      "401920574",
      "2026-12-23T01:30:00Z",
      "Xavier Musketeers",
      "Creighton Bluejays"
    ],
    "proposed": [
      "401920574",
      "2026-12-23T01:30Z",
      "Xavier Musketeers",
      "Creighton Bluejays"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906813",
    "current": [
      "401906813",
      "2026-12-23T01:30:00Z",
      "SMU Mustangs",
      "Oklahoma Sooners"
    ],
    "proposed": [
      "401906813",
      "2026-12-23T01:30Z",
      "SMU Mustangs",
      "Oklahoma Sooners"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921745",
    "current": [
      "401921745",
      "2026-12-23T02:00:00Z",
      "BYU Cougars",
      "La Salle Explorers"
    ],
    "proposed": [
      "401921745",
      "2026-12-23T02:00Z",
      "BYU Cougars",
      "La Salle Explorers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922520",
    "current": [
      "401922520",
      "2026-12-23T02:00:00Z",
      "Valparaiso Beacons",
      "Evansville Purple Aces"
    ],
    "proposed": [
      "401922520",
      "2026-12-23T02:00Z",
      "Valparaiso Beacons",
      "Evansville Purple Aces"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921762",
    "current": [
      "401921762",
      "2026-12-23T02:00:00Z",
      "Utah Utes",
      "Southern Utah Thunderbirds"
    ],
    "proposed": [
      "401921762",
      "2026-12-23T02:00Z",
      "Utah Utes",
      "Southern Utah Thunderbirds"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917585",
    "current": [
      "401917585",
      "2026-12-23T02:00:00Z",
      "Saint Mary's Gaels",
      "Harvard Crimson"
    ],
    "proposed": [
      "401917585",
      "2026-12-23T02:00Z",
      "Saint Mary's Gaels",
      "Harvard Crimson"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401926775",
    "current": [
      "401926775",
      "2026-12-23T03:00:00Z",
      "USC Trojans",
      "Western Michigan Broncos"
    ],
    "proposed": [
      "401926775",
      "2026-12-23T03:00Z",
      "USC Trojans",
      "Western Michigan Broncos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920725",
    "current": [
      "401920725",
      "2026-12-23T03:00:00Z",
      "Eastern Washington Eagles",
      "Washington State Cougars"
    ],
    "proposed": [
      "401920725",
      "2026-12-23T03:00Z",
      "Eastern Washington Eagles",
      "Washington State Cougars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920127",
    "current": [
      "401920127",
      "2026-12-23T03:00:00Z",
      "UNLV Rebels",
      "Cal Poly Mustangs"
    ],
    "proposed": [
      "401920127",
      "2026-12-23T03:00Z",
      "UNLV Rebels",
      "Cal Poly Mustangs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917586",
    "current": [
      "401917586",
      "2026-12-23T03:00:00Z",
      "Sacramento State Hornets",
      "Pacific Tigers"
    ],
    "proposed": [
      "401917586",
      "2026-12-23T03:00Z",
      "Sacramento State Hornets",
      "Pacific Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911529",
    "current": [
      "401911529",
      "2026-12-23T03:00:00Z",
      "Seattle U Redhawks",
      "UC Davis Aggies"
    ],
    "proposed": [
      "401911529",
      "2026-12-23T03:00Z",
      "Seattle U Redhawks",
      "UC Davis Aggies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925666",
    "current": [
      "401925666",
      "2026-12-23T04:59:00Z",
      "Hawai'i Rainbow Warriors",
      "Alabama State Hornets"
    ],
    "proposed": [
      "401925666",
      "2026-12-23T04:59Z",
      "Hawai'i Rainbow Warriors",
      "Alabama State Hornets"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261222&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401928827",
    "current": [
      "401928827",
      "2026-12-23T19:00:00Z",
      "Robert Morris Colonials",
      "Ohio Bobcats"
    ],
    "proposed": [
      "401928827",
      "2026-12-23T19:00Z",
      "Robert Morris Colonials",
      "Ohio Bobcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920578",
    "current": [
      "401920578",
      "2026-12-23T20:00:00Z",
      "UConn Huskies",
      "Georgetown Hoyas"
    ],
    "proposed": [
      "401920578",
      "2026-12-23T20:00Z",
      "UConn Huskies",
      "Georgetown Hoyas"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929173",
    "current": [
      "401929173",
      "2026-12-23T20:30:00Z",
      "Boise State Broncos",
      "New Mexico Lobos"
    ],
    "proposed": [
      "401929173",
      "2026-12-23T20:30Z",
      "Boise State Broncos",
      "New Mexico Lobos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920576",
    "current": [
      "401920576",
      "2026-12-23T23:00:00Z",
      "Butler Bulldogs",
      "Marquette Golden Eagles"
    ],
    "proposed": [
      "401920576",
      "2026-12-23T23:00Z",
      "Butler Bulldogs",
      "Marquette Golden Eagles"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917589",
    "current": [
      "401917589",
      "2026-12-23T23:00:00Z",
      "Oregon State Beavers",
      "Santa Clara Broncos"
    ],
    "proposed": [
      "401917589",
      "2026-12-23T23:00Z",
      "Oregon State Beavers",
      "Santa Clara Broncos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911194",
    "current": [
      "401911194",
      "2026-12-24T00:00:00Z",
      "Dayton Flyers",
      "SE Louisiana Lions"
    ],
    "proposed": [
      "401911194",
      "2026-12-24T00:00Z",
      "Dayton Flyers",
      "SE Louisiana Lions"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920577",
    "current": [
      "401920577",
      "2026-12-24T01:00:00Z",
      "Seton Hall Pirates",
      "St. John's Red Storm"
    ],
    "proposed": [
      "401920577",
      "2026-12-24T01:00Z",
      "Seton Hall Pirates",
      "St. John's Red Storm"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921738",
    "current": [
      "401921738",
      "2026-12-24T01:00:00Z",
      "Arizona State Sun Devils",
      "Idaho Vandals"
    ],
    "proposed": [
      "401921738",
      "2026-12-24T01:00Z",
      "Arizona State Sun Devils",
      "Idaho Vandals"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261223&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925784",
    "current": [
      "401925784",
      "2026-12-27T19:00:00Z",
      "Duquesne Dukes",
      "Cleary University Cougars"
    ],
    "proposed": [
      "401925784",
      "2026-12-27T19:00Z",
      "Duquesne Dukes",
      "Cleary University Cougars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261227&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911260",
    "current": [
      "401911260",
      "2026-12-27T20:00:00Z",
      "Saint Louis Billikens",
      "Missouri Baptist Spartans"
    ],
    "proposed": [
      "401911260",
      "2026-12-27T20:00Z",
      "Saint Louis Billikens",
      "Missouri Baptist Spartans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261227&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920083",
    "current": [
      "401920083",
      "2026-12-27T21:00:00Z",
      "George Mason Patriots",
      "McDaniel Green Terror"
    ],
    "proposed": [
      "401920083",
      "2026-12-27T21:00Z",
      "George Mason Patriots",
      "McDaniel Green Terror"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261227&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401923267",
    "current": [
      "401923267",
      "2026-12-28T18:00:00Z",
      "Florida Atlantic Owls",
      "St. Thomas (FL) Bobcats"
    ],
    "proposed": [
      "401923267",
      "2026-12-28T18:00Z",
      "Florida Atlantic Owls",
      "St. Thomas (FL) Bobcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911269",
    "current": [
      "401911269",
      "2026-12-28T19:00:00Z",
      "St. Bonaventure Bonnies",
      "Roberts Wesleyan Redhawks"
    ],
    "proposed": [
      "401911269",
      "2026-12-28T19:00Z",
      "St. Bonaventure Bonnies",
      "Roberts Wesleyan Redhawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917590",
    "current": [
      "401917590",
      "2026-12-28T22:00:00Z",
      "Portland Pilots",
      "Evergreen State Geoducks"
    ],
    "proposed": [
      "401917590",
      "2026-12-28T22:00Z",
      "Portland Pilots",
      "Evergreen State Geoducks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921041",
    "current": [
      "401921041",
      "2026-12-29T00:00:00Z",
      "Ole Miss Rebels",
      "Jackson State Tigers"
    ],
    "proposed": [
      "401921041",
      "2026-12-29T00:00Z",
      "Ole Miss Rebels",
      "Jackson State Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911400",
    "current": [
      "401911400",
      "2026-12-29T00:00:00Z",
      "Kentucky Wildcats",
      "Gardner-Webb Runnin' Bulldogs"
    ],
    "proposed": [
      "401911400",
      "2026-12-29T00:00Z",
      "Kentucky Wildcats",
      "Gardner-Webb Runnin' Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921138",
    "current": [
      "401921138",
      "2026-12-29T00:30:00Z",
      "Texas Tech Red Raiders",
      "Mississippi Valley State Delta Devils"
    ],
    "proposed": [
      "401921138",
      "2026-12-29T00:30Z",
      "Texas Tech Red Raiders",
      "Mississippi Valley State Delta Devils"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906799",
    "current": [
      "401906799",
      "2026-12-29T00:30:00Z",
      "Mississippi State Bulldogs",
      "Campbell Fighting Camels"
    ],
    "proposed": [
      "401906799",
      "2026-12-29T00:30Z",
      "Mississippi State Bulldogs",
      "Campbell Fighting Camels"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921814",
    "current": [
      "401921814",
      "2026-12-29T01:00:00Z",
      "LSU Tigers",
      "Washington State Cougars"
    ],
    "proposed": [
      "401921814",
      "2026-12-29T01:00Z",
      "LSU Tigers",
      "Washington State Cougars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906814",
    "current": [
      "401906814",
      "2026-12-29T01:00:00Z",
      "Oklahoma Sooners",
      "UL Monroe Warhawks"
    ],
    "proposed": [
      "401906814",
      "2026-12-29T01:00Z",
      "Oklahoma Sooners",
      "UL Monroe Warhawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909749",
    "current": [
      "401909749",
      "2026-12-29T02:00:00Z",
      "Arizona Wildcats",
      "Incarnate Word Cardinals"
    ],
    "proposed": [
      "401909749",
      "2026-12-29T02:00Z",
      "Arizona Wildcats",
      "Incarnate Word Cardinals"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911530",
    "current": [
      "401911530",
      "2026-12-29T02:00:00Z",
      "UC Davis Aggies",
      "Pacific Union Pioneers"
    ],
    "proposed": [
      "401911530",
      "2026-12-29T02:00Z",
      "UC Davis Aggies",
      "Pacific Union Pioneers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401924726",
    "current": [
      "401924726",
      "2026-12-29T03:00:00Z",
      "Washington Huskies",
      "Cornell Big Red"
    ],
    "proposed": [
      "401924726",
      "2026-12-29T03:00Z",
      "Washington Huskies",
      "Cornell Big Red"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261228&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922521",
    "current": null,
    "proposed": [
      "401922521",
      "2026-12-29T05:00Z",
      "Indiana State Sycamores",
      "Drake Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": false,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "withheld placeholder; retain existing value if present",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918095",
    "current": [
      "401918095",
      "2026-12-29T17:00:00Z",
      "Clemson Tigers",
      "Virginia Cavaliers"
    ],
    "proposed": [
      "401918095",
      "2026-12-29T17:00Z",
      "Clemson Tigers",
      "Virginia Cavaliers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919046",
    "current": [
      "401919046",
      "2026-12-29T19:00:00Z",
      "Oklahoma State Cowboys",
      "Houston Christian Huskies"
    ],
    "proposed": [
      "401919046",
      "2026-12-29T19:00Z",
      "Oklahoma State Cowboys",
      "Houston Christian Huskies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401928847",
    "current": [
      "401928847",
      "2026-12-29T20:00:00Z",
      "Ohio Bobcats",
      "Bryant & Stratton (OH) Bobcats"
    ],
    "proposed": [
      "401928847",
      "2026-12-29T20:00Z",
      "Ohio Bobcats",
      "Bryant & Stratton (OH) Bobcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911068",
    "current": [
      "401911068",
      "2026-12-29T20:30:00Z",
      "Central Michigan Chippewas",
      "Michigan Dearborn Wolves"
    ],
    "proposed": [
      "401911068",
      "2026-12-29T20:30Z",
      "Central Michigan Chippewas",
      "Michigan Dearborn Wolves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925102",
    "current": [
      "401925102",
      "2026-12-29T21:00:00Z",
      "Houston Cougars",
      "Texas A&M-Corpus Christi Islanders"
    ],
    "proposed": [
      "401925102",
      "2026-12-29T21:00Z",
      "Houston Cougars",
      "Texas A&M-Corpus Christi Islanders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921824",
    "current": [
      "401921824",
      "2026-12-29T21:00:00Z",
      "South Carolina Gamecocks",
      "South Carolina State Bulldogs"
    ],
    "proposed": [
      "401921824",
      "2026-12-29T21:00Z",
      "South Carolina Gamecocks",
      "South Carolina State Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921752",
    "current": [
      "401921752",
      "2026-12-29T22:00:00Z",
      "Cincinnati Bearcats",
      "Bethune-Cookman Wildcats"
    ],
    "proposed": [
      "401921752",
      "2026-12-29T22:00Z",
      "Cincinnati Bearcats",
      "Bethune-Cookman Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906778",
    "current": [
      "401906778",
      "2026-12-29T23:00:00Z",
      "Florida Gators",
      "Long Island University Sharks"
    ],
    "proposed": [
      "401906778",
      "2026-12-29T23:00Z",
      "Florida Gators",
      "Long Island University Sharks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401926137",
    "current": [
      "401926137",
      "2026-12-29T23:00:00Z",
      "Rutgers Scarlet Knights",
      "Delaware State Hornets"
    ],
    "proposed": [
      "401926137",
      "2026-12-29T23:00Z",
      "Rutgers Scarlet Knights",
      "Delaware State Hornets"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918093",
    "current": [
      "401918093",
      "2026-12-29T23:00:00Z",
      "Florida State Seminoles",
      "Syracuse Orange"
    ],
    "proposed": [
      "401918093",
      "2026-12-29T23:00Z",
      "Florida State Seminoles",
      "Syracuse Orange"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911065",
    "current": [
      "401911065",
      "2026-12-29T23:00:00Z",
      "Bowling Green Falcons",
      "Aquinas Saints"
    ],
    "proposed": [
      "401911065",
      "2026-12-29T23:00Z",
      "Bowling Green Falcons",
      "Aquinas Saints"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401916302",
    "current": [
      "401916302",
      "2026-12-29T23:30:00Z",
      "Maryland Terrapins",
      "Radford Highlanders"
    ],
    "proposed": [
      "401916302",
      "2026-12-29T23:30Z",
      "Maryland Terrapins",
      "Radford Highlanders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401913534",
    "current": [
      "401913534",
      "2026-12-30T00:00:00Z",
      "Illinois Fighting Illini",
      "Seattle U Redhawks"
    ],
    "proposed": [
      "401913534",
      "2026-12-30T00:00Z",
      "Illinois Fighting Illini",
      "Seattle U Redhawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906859",
    "current": [
      "401906859",
      "2026-12-30T00:00:00Z",
      "Tennessee Volunteers",
      "Norfolk State Spartans"
    ],
    "proposed": [
      "401906859",
      "2026-12-30T00:00Z",
      "Tennessee Volunteers",
      "Norfolk State Spartans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401928844",
    "current": [
      "401928844",
      "2026-12-30T00:00:00Z",
      "Miami (OH) RedHawks",
      "Union Commonwealth (KY) Bulldogs"
    ],
    "proposed": [
      "401928844",
      "2026-12-30T00:00Z",
      "Miami (OH) RedHawks",
      "Union Commonwealth (KY) Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401928839",
    "current": [
      "401928839",
      "2026-12-30T00:00:00Z",
      "Villanova Wildcats",
      "Fairleigh Dickinson Knights"
    ],
    "proposed": [
      "401928839",
      "2026-12-30T00:00Z",
      "Villanova Wildcats",
      "Fairleigh Dickinson Knights"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401924916",
    "current": [
      "401924916",
      "2026-12-30T00:00:00Z",
      "UNLV Rebels",
      "Westminster (UT) Griffins"
    ],
    "proposed": [
      "401924916",
      "2026-12-30T00:00Z",
      "UNLV Rebels",
      "Westminster (UT) Griffins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922524",
    "current": [
      "401922524",
      "2026-12-30T00:00:00Z",
      "Belmont Bruins",
      "Northern Iowa Panthers"
    ],
    "proposed": [
      "401922524",
      "2026-12-30T00:00Z",
      "Belmont Bruins",
      "Northern Iowa Panthers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911067",
    "current": [
      "401911067",
      "2026-12-30T00:00:00Z",
      "Massachusetts Minutemen",
      "Akron Zips"
    ],
    "proposed": [
      "401911067",
      "2026-12-30T00:00Z",
      "Massachusetts Minutemen",
      "Akron Zips"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911066",
    "current": [
      "401911066",
      "2026-12-30T00:00:00Z",
      "Ball State Cardinals",
      "East West Phantoms"
    ],
    "proposed": [
      "401911066",
      "2026-12-30T00:00Z",
      "Ball State Cardinals",
      "East West Phantoms"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909758",
    "current": [
      "401909758",
      "2026-12-30T00:00:00Z",
      "Baylor Bears",
      "Mississippi Valley State Delta Devils"
    ],
    "proposed": [
      "401909758",
      "2026-12-30T00:00Z",
      "Baylor Bears",
      "Mississippi Valley State Delta Devils"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906790",
    "current": [
      "401906790",
      "2026-12-30T00:00:00Z",
      "Georgia Bulldogs",
      "North Florida Ospreys"
    ],
    "proposed": [
      "401906790",
      "2026-12-30T00:00Z",
      "Georgia Bulldogs",
      "North Florida Ospreys"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906875",
    "current": [
      "401906875",
      "2026-12-30T01:00:00Z",
      "Texas Longhorns",
      "East Texas A&M Lions"
    ],
    "proposed": [
      "401906875",
      "2026-12-30T01:00Z",
      "Texas Longhorns",
      "East Texas A&M Lions"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921190",
    "current": [
      "401921190",
      "2026-12-30T01:00:00Z",
      "Michigan State Spartans",
      "Pennsylvania Quakers"
    ],
    "proposed": [
      "401921190",
      "2026-12-30T01:00Z",
      "Michigan State Spartans",
      "Pennsylvania Quakers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921830",
    "current": [
      "401921830",
      "2026-12-30T01:00:00Z",
      "Vanderbilt Commodores",
      "Alcorn State Braves"
    ],
    "proposed": [
      "401921830",
      "2026-12-30T01:00Z",
      "Vanderbilt Commodores",
      "Alcorn State Braves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909795",
    "current": [
      "401909795",
      "2026-12-30T01:00:00Z",
      "Kansas Jayhawks",
      "LSU New Orleans Privateers"
    ],
    "proposed": [
      "401909795",
      "2026-12-30T01:00Z",
      "Kansas Jayhawks",
      "LSU New Orleans Privateers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918094",
    "current": [
      "401918094",
      "2026-12-30T01:00:00Z",
      "Miami Hurricanes",
      "NC State Wolfpack"
    ],
    "proposed": [
      "401918094",
      "2026-12-30T01:00Z",
      "Miami Hurricanes",
      "NC State Wolfpack"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920815",
    "current": [
      "401920815",
      "2026-12-30T01:00:00Z",
      "Texas A&M Aggies",
      "Prairie View A&M Panthers"
    ],
    "proposed": [
      "401920815",
      "2026-12-30T01:00Z",
      "Texas A&M Aggies",
      "Prairie View A&M Panthers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925111",
    "current": [
      "401925111",
      "2026-12-30T01:00:00Z",
      "Arkansas Razorbacks",
      "UT Rio Grande Valley Vaqueros"
    ],
    "proposed": [
      "401925111",
      "2026-12-30T01:00Z",
      "Arkansas Razorbacks",
      "UT Rio Grande Valley Vaqueros"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922523",
    "current": [
      "401922523",
      "2026-12-30T01:00:00Z",
      "Murray State Racers",
      "UIC Flames"
    ],
    "proposed": [
      "401922523",
      "2026-12-30T01:00Z",
      "Murray State Racers",
      "UIC Flames"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922522",
    "current": [
      "401922522",
      "2026-12-30T01:00:00Z",
      "Evansville Purple Aces",
      "Illinois State Redbirds"
    ],
    "proposed": [
      "401922522",
      "2026-12-30T01:00Z",
      "Evansville Purple Aces",
      "Illinois State Redbirds"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919743",
    "current": [
      "401919743",
      "2026-12-30T01:00:00Z",
      "Northwestern Wildcats",
      "Chicago State Cougars"
    ],
    "proposed": [
      "401919743",
      "2026-12-30T01:00Z",
      "Northwestern Wildcats",
      "Chicago State Cougars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401919055",
    "current": [
      "401919055",
      "2026-12-30T01:00:00Z",
      "TCU Horned Frogs",
      "Oral Roberts Golden Eagles"
    ],
    "proposed": [
      "401919055",
      "2026-12-30T01:00Z",
      "TCU Horned Frogs",
      "Oral Roberts Golden Eagles"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917593",
    "current": [
      "401917593",
      "2026-12-30T01:00:00Z",
      "Santa Clara Broncos",
      "Dominican (CA) Penguins"
    ],
    "proposed": [
      "401917593",
      "2026-12-30T01:00Z",
      "Santa Clara Broncos",
      "Dominican (CA) Penguins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401916312",
    "current": [
      "401916312",
      "2026-12-30T01:00:00Z",
      "Minnesota Golden Gophers",
      "UTSA Roadrunners"
    ],
    "proposed": [
      "401916312",
      "2026-12-30T01:00Z",
      "Minnesota Golden Gophers",
      "UTSA Roadrunners"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911355",
    "current": [
      "401911355",
      "2026-12-30T01:00:00Z",
      "Grand Canyon Lopes",
      "Justice Lions"
    ],
    "proposed": [
      "401911355",
      "2026-12-30T01:00Z",
      "Grand Canyon Lopes",
      "Justice Lions"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909806",
    "current": [
      "401909806",
      "2026-12-30T01:00:00Z",
      "Kansas State Wildcats",
      "Omaha Mavericks"
    ],
    "proposed": [
      "401909806",
      "2026-12-30T01:00Z",
      "Kansas State Wildcats",
      "Omaha Mavericks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909782",
    "current": [
      "401909782",
      "2026-12-30T01:00:00Z",
      "Iowa State Cyclones",
      "New Hampshire Wildcats"
    ],
    "proposed": [
      "401909782",
      "2026-12-30T01:00Z",
      "Iowa State Cyclones",
      "New Hampshire Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401909770",
    "current": [
      "401909770",
      "2026-12-30T01:00:00Z",
      "Colorado Buffaloes",
      "Denver Pioneers"
    ],
    "proposed": [
      "401909770",
      "2026-12-30T01:00Z",
      "Colorado Buffaloes",
      "Denver Pioneers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920805",
    "current": [
      "401920805",
      "2026-12-30T01:30:00Z",
      "Auburn Tigers",
      "Morgan State Bears"
    ],
    "proposed": [
      "401920805",
      "2026-12-30T01:30Z",
      "Auburn Tigers",
      "Morgan State Bears"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920731",
    "current": [
      "401920731",
      "2026-12-30T01:30:00Z",
      "Iowa Hawkeyes",
      "South Dakota Coyotes"
    ],
    "proposed": [
      "401920731",
      "2026-12-30T01:30Z",
      "Iowa Hawkeyes",
      "South Dakota Coyotes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917592",
    "current": [
      "401917592",
      "2026-12-30T02:00:00Z",
      "Utah State Aggies",
      "Pacific Tigers"
    ],
    "proposed": [
      "401917592",
      "2026-12-30T02:00Z",
      "Utah State Aggies",
      "Pacific Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401944365",
    "current": [
      "401944365",
      "2026-12-30T02:00:00Z",
      "New Mexico Lobos",
      "Northern New Mexico Eagles"
    ],
    "proposed": [
      "401944365",
      "2026-12-30T02:00Z",
      "New Mexico Lobos",
      "Northern New Mexico Eagles"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929618",
    "current": [
      "401929618",
      "2026-12-30T02:00:00Z",
      "UTEP Miners",
      "New Mexico Highlands Cowboys"
    ],
    "proposed": [
      "401929618",
      "2026-12-30T02:00Z",
      "UTEP Miners",
      "New Mexico Highlands Cowboys"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929183",
    "current": [
      "401929183",
      "2026-12-30T03:00:00Z",
      "UC Irvine Anteaters",
      "Fresno State Bulldogs"
    ],
    "proposed": [
      "401929183",
      "2026-12-30T02:00Z",
      "UC Irvine Anteaters",
      "Fresno State Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "missing independent reconciliation",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925019",
    "current": [
      "401925019",
      "2026-12-30T02:00:00Z",
      "Boise State Broncos",
      "Lamar Cardinals"
    ],
    "proposed": [
      "401925019",
      "2026-12-30T02:00Z",
      "Boise State Broncos",
      "Lamar Cardinals"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922525",
    "current": [
      "401922525",
      "2026-12-30T02:00:00Z",
      "Bradley Braves",
      "Valparaiso Beacons"
    ],
    "proposed": [
      "401922525",
      "2026-12-30T02:00Z",
      "Bradley Braves",
      "Valparaiso Beacons"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920958",
    "current": [
      "401920958",
      "2026-12-30T02:00:00Z",
      "Arizona State Sun Devils",
      "Southern Illinois Salukis"
    ],
    "proposed": [
      "401920958",
      "2026-12-30T02:00Z",
      "Arizona State Sun Devils",
      "Southern Illinois Salukis"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401926140",
    "current": [
      "401926140",
      "2026-12-30T03:00:00Z",
      "UCLA Bruins",
      "San Diego State Aztecs"
    ],
    "proposed": [
      "401926140",
      "2026-12-30T03:00Z",
      "UCLA Bruins",
      "San Diego State Aztecs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921070",
    "current": [
      "401921070",
      "2026-12-30T03:00:00Z",
      "San Francisco Dons",
      "Yale Bulldogs"
    ],
    "proposed": [
      "401921070",
      "2026-12-30T03:00Z",
      "San Francisco Dons",
      "Yale Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917594",
    "current": [
      "401917594",
      "2026-12-30T03:00:00Z",
      "Loyola Marymount Lions",
      "Pepperdine Waves"
    ],
    "proposed": [
      "401917594",
      "2026-12-30T03:00Z",
      "Loyola Marymount Lions",
      "Pepperdine Waves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917591",
    "current": [
      "401917591",
      "2026-12-30T03:00:00Z",
      "Saint Mary's Gaels",
      "Princeton Tigers"
    ],
    "proposed": [
      "401917591",
      "2026-12-30T03:00Z",
      "Saint Mary's Gaels",
      "Princeton Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911464",
    "current": [
      "401911464",
      "2026-12-30T03:00:00Z",
      "Nevada Wolf Pack",
      "South Dakota State Jackrabbits"
    ],
    "proposed": [
      "401911464",
      "2026-12-30T03:00Z",
      "Nevada Wolf Pack",
      "South Dakota State Jackrabbits"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911344",
    "current": [
      "401911344",
      "2026-12-30T03:00:00Z",
      "Utah Utes",
      "Air Force Falcons"
    ],
    "proposed": [
      "401911344",
      "2026-12-30T03:00Z",
      "Utah Utes",
      "Air Force Falcons"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401906768",
    "current": [
      "401906768",
      "2026-12-30T03:00:00Z",
      "Alabama Crimson Tide",
      "Samford Bulldogs"
    ],
    "proposed": [
      "401906768",
      "2026-12-30T03:00Z",
      "Alabama Crimson Tide",
      "Samford Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401925736",
    "current": [
      "401925736",
      "2026-12-30T17:00:00Z",
      "Michigan Wolverines",
      "Toledo Rockets"
    ],
    "proposed": [
      "401925736",
      "2026-12-30T17:00Z",
      "Michigan Wolverines",
      "Toledo Rockets"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401926066",
    "current": [
      "401926066",
      "2026-12-30T19:00:00Z",
      "Nebraska Cornhuskers",
      "New Haven Chargers"
    ],
    "proposed": [
      "401926066",
      "2026-12-30T19:00Z",
      "Nebraska Cornhuskers",
      "New Haven Chargers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927750",
    "current": [
      "401927750",
      "2026-12-30T19:00:00Z",
      "Rice Owls",
      "Temple Owls"
    ],
    "proposed": [
      "401927750",
      "2026-12-30T19:00Z",
      "Rice Owls",
      "Temple Owls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918097",
    "current": [
      "401918097",
      "2026-12-30T19:00:00Z",
      "Notre Dame Fighting Irish",
      "Stanford Cardinal"
    ],
    "proposed": [
      "401918097",
      "2026-12-30T19:00Z",
      "Notre Dame Fighting Irish",
      "Stanford Cardinal"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921891",
    "current": [
      "401921891",
      "2026-12-30T21:00:00Z",
      "Ohio State Buckeyes",
      "Oregon Ducks"
    ],
    "proposed": [
      "401921891",
      "2026-12-30T21:00Z",
      "Ohio State Buckeyes",
      "Oregon Ducks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920580",
    "current": [
      "401920580",
      "2026-12-30T21:00:00Z",
      "DePaul Blue Demons",
      "Seton Hall Pirates"
    ],
    "proposed": [
      "401920580",
      "2026-12-30T21:00Z",
      "DePaul Blue Demons",
      "Seton Hall Pirates"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918096",
    "current": [
      "401918096",
      "2026-12-30T21:00:00Z",
      "North Carolina Tar Heels",
      "California Golden Bears"
    ],
    "proposed": [
      "401918096",
      "2026-12-30T21:00Z",
      "North Carolina Tar Heels",
      "California Golden Bears"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920581",
    "current": [
      "401920581",
      "2026-12-30T23:00:00Z",
      "Providence Friars",
      "St. John's Red Storm"
    ],
    "proposed": [
      "401920581",
      "2026-12-30T23:00Z",
      "Providence Friars",
      "St. John's Red Storm"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921892",
    "current": [
      "401921892",
      "2026-12-30T23:00:00Z",
      "Purdue Boilermakers",
      "USC Trojans"
    ],
    "proposed": [
      "401921892",
      "2026-12-30T23:00Z",
      "Purdue Boilermakers",
      "USC Trojans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927339",
    "current": [
      "401927339",
      "2026-12-31T00:00:00Z",
      "Fordham Rams",
      "Saint Louis Billikens"
    ],
    "proposed": [
      "401927339",
      "2026-12-31T00:00Z",
      "Fordham Rams",
      "Saint Louis Billikens"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927338",
    "current": [
      "401927338",
      "2026-12-31T00:00:00Z",
      "George Mason Patriots",
      "Richmond Spiders"
    ],
    "proposed": [
      "401927338",
      "2026-12-31T00:00Z",
      "George Mason Patriots",
      "Richmond Spiders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927337",
    "current": [
      "401927337",
      "2026-12-31T00:00:00Z",
      "Saint Joseph's Hawks",
      "Rhode Island Rams"
    ],
    "proposed": [
      "401927337",
      "2026-12-31T00:00Z",
      "Saint Joseph's Hawks",
      "Rhode Island Rams"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927336",
    "current": [
      "401927336",
      "2026-12-31T00:00:00Z",
      "Dayton Flyers",
      "La Salle Explorers"
    ],
    "proposed": [
      "401927336",
      "2026-12-31T00:00Z",
      "Dayton Flyers",
      "La Salle Explorers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927334",
    "current": [
      "401927334",
      "2026-12-31T00:00:00Z",
      "Duquesne Dukes",
      "Davidson Wildcats"
    ],
    "proposed": [
      "401927334",
      "2026-12-31T00:00Z",
      "Duquesne Dukes",
      "Davidson Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918098",
    "current": [
      "401918098",
      "2026-12-31T00:30:00Z",
      "Georgia Tech Yellow Jackets",
      "Duke Blue Devils"
    ],
    "proposed": [
      "401918098",
      "2026-12-31T00:30Z",
      "Georgia Tech Yellow Jackets",
      "Duke Blue Devils"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927748",
    "current": [
      "401927748",
      "2026-12-31T00:30:00Z",
      "UAB Blazers",
      "Tulane Green Wave"
    ],
    "proposed": [
      "401927748",
      "2026-12-31T00:30Z",
      "UAB Blazers",
      "Tulane Green Wave"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927751",
    "current": [
      "401927751",
      "2026-12-31T01:00:00Z",
      "Tulsa Golden Hurricane",
      "South Florida Bulls"
    ],
    "proposed": [
      "401927751",
      "2026-12-31T01:00Z",
      "Tulsa Golden Hurricane",
      "South Florida Bulls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927340",
    "current": [
      "401927340",
      "2026-12-31T01:00:00Z",
      "St. Bonaventure Bonnies",
      "VCU Rams"
    ],
    "proposed": [
      "401927340",
      "2026-12-31T01:00Z",
      "St. Bonaventure Bonnies",
      "VCU Rams"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927335",
    "current": [
      "401927335",
      "2026-12-31T01:00:00Z",
      "Loyola Chicago Ramblers",
      "George Washington Revolutionaries"
    ],
    "proposed": [
      "401927335",
      "2026-12-31T01:00Z",
      "Loyola Chicago Ramblers",
      "George Washington Revolutionaries"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920899",
    "current": [
      "401920899",
      "2026-12-31T01:00:00Z",
      "Wisconsin Badgers",
      "Colorado State Rams"
    ],
    "proposed": [
      "401920899",
      "2026-12-31T01:00Z",
      "Wisconsin Badgers",
      "Colorado State Rams"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920579",
    "current": [
      "401920579",
      "2026-12-31T01:00:00Z",
      "Georgetown Hoyas",
      "Xavier Musketeers"
    ],
    "proposed": [
      "401920579",
      "2026-12-31T01:00Z",
      "Georgetown Hoyas",
      "Xavier Musketeers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918099",
    "current": [
      "401918099",
      "2026-12-31T01:00:00Z",
      "Virginia Tech Hokies",
      "Louisville Cardinals"
    ],
    "proposed": [
      "401918099",
      "2026-12-31T01:00Z",
      "Virginia Tech Hokies",
      "Louisville Cardinals"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927749",
    "current": [
      "401927749",
      "2026-12-31T02:30:00Z",
      "Memphis Tigers",
      "East Carolina Pirates"
    ],
    "proposed": [
      "401927749",
      "2026-12-31T02:30Z",
      "Memphis Tigers",
      "East Carolina Pirates"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929195",
    "current": [
      "401929195",
      "2026-12-31T03:00:00Z",
      "Oregon State Beavers",
      "Western Oregon Wolves"
    ],
    "proposed": [
      "401929195",
      "2026-12-31T03:00Z",
      "Oregon State Beavers",
      "Western Oregon Wolves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261230&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929147",
    "current": [
      "401929147",
      "2026-12-31T22:00:00Z",
      "San Diego State Aztecs",
      "Life Pacific Warriors"
    ],
    "proposed": [
      "401929147",
      "2026-12-31T22:00Z",
      "San Diego State Aztecs",
      "Life Pacific Warriors"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261231&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920582",
    "current": [
      "401920582",
      "2026-12-31T22:00:00Z",
      "Creighton Bluejays",
      "Marquette Golden Eagles"
    ],
    "proposed": [
      "401920582",
      "2026-12-31T22:00Z",
      "Creighton Bluejays",
      "Marquette Golden Eagles"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261231&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927752",
    "current": [
      "401927752",
      "2026-12-31T23:00:00Z",
      "Florida Atlantic Owls",
      "Charlotte 49ers"
    ],
    "proposed": [
      "401927752",
      "2026-12-31T23:00Z",
      "Florida Atlantic Owls",
      "Charlotte 49ers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261231&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920583",
    "current": [
      "401920583",
      "2027-01-01T00:00:00Z",
      "Butler Bulldogs",
      "UConn Huskies"
    ],
    "proposed": [
      "401920583",
      "2027-01-01T00:00Z",
      "Butler Bulldogs",
      "UConn Huskies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261231&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927753",
    "current": [
      "401927753",
      "2027-01-01T01:00:00Z",
      "Wichita State Shockers",
      "North Texas Mean Green"
    ],
    "proposed": [
      "401927753",
      "2027-01-01T01:00Z",
      "Wichita State Shockers",
      "North Texas Mean Green"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261231&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401924727",
    "current": [
      "401924727",
      "2027-01-01T01:00:00Z",
      "Gonzaga Bulldogs",
      "Cornell Big Red"
    ],
    "proposed": [
      "401924727",
      "2027-01-01T01:00Z",
      "Gonzaga Bulldogs",
      "Cornell Big Red"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261231&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929294",
    "current": null,
    "proposed": [
      "401929294",
      "2027-01-01T21:00Z",
      "Utah State Aggies",
      "Westminster (UT) Griffins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270101&groups=50&limit=1000",
    "decision": "missing independent reconciliation",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922526",
    "current": [
      "401922526",
      "2027-01-01T21:00:00Z",
      "Murray State Racers",
      "Drake Bulldogs"
    ],
    "proposed": [
      "401922526",
      "2027-01-01T21:00Z",
      "Murray State Racers",
      "Drake Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270101&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922527",
    "current": [
      "401922527",
      "2027-01-01T22:00:00Z",
      "Belmont Bruins",
      "UIC Flames"
    ],
    "proposed": [
      "401922527",
      "2027-01-01T22:00Z",
      "Belmont Bruins",
      "UIC Flames"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270101&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911422",
    "current": [
      "401911422",
      "2027-01-02T22:00:00Z",
      "San Jos\u00e9 State Spartans",
      "Hawai'i Rainbow Warriors"
    ],
    "proposed": [
      "401911422",
      "2027-01-02T05:00Z",
      "San Jos\u00e9 State Spartans",
      "Hawai'i Rainbow Warriors"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": false,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "withheld placeholder; retain existing value if present",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922774",
    "current": [
      "401922774",
      "2027-01-02T17:00:00Z",
      "Cincinnati Bearcats",
      "Texas Tech Red Raiders"
    ],
    "proposed": [
      "401922774",
      "2027-01-02T17:00Z",
      "Cincinnati Bearcats",
      "Texas Tech Red Raiders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922772",
    "current": [
      "401922772",
      "2027-01-02T17:00:00Z",
      "Baylor Bears",
      "Kansas State Wildcats"
    ],
    "proposed": [
      "401922772",
      "2027-01-02T17:00Z",
      "Baylor Bears",
      "Kansas State Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921898",
    "current": [
      "401921898",
      "2027-01-02T17:00:00Z",
      "Purdue Boilermakers",
      "Rutgers Scarlet Knights"
    ],
    "proposed": [
      "401921898",
      "2027-01-02T17:00Z",
      "Purdue Boilermakers",
      "Rutgers Scarlet Knights"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921893",
    "current": [
      "401921893",
      "2027-01-02T17:00:00Z",
      "Iowa Hawkeyes",
      "Ohio State Buckeyes"
    ],
    "proposed": [
      "401921893",
      "2027-01-02T17:00Z",
      "Iowa Hawkeyes",
      "Ohio State Buckeyes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920585",
    "current": [
      "401920585",
      "2027-01-02T17:00:00Z",
      "Xavier Musketeers",
      "Seton Hall Pirates"
    ],
    "proposed": [
      "401920585",
      "2027-01-02T17:00Z",
      "Xavier Musketeers",
      "Seton Hall Pirates"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918105",
    "current": [
      "401918105",
      "2027-01-02T17:00:00Z",
      "Syracuse Orange",
      "Georgia Tech Yellow Jackets"
    ],
    "proposed": [
      "401918105",
      "2027-01-02T17:00Z",
      "Syracuse Orange",
      "Georgia Tech Yellow Jackets"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902306",
    "current": [
      "401902306",
      "2027-01-02T17:00:00Z",
      "Oklahoma Sooners",
      "Kentucky Wildcats"
    ],
    "proposed": [
      "401902306",
      "2027-01-02T17:00Z",
      "Oklahoma Sooners",
      "Kentucky Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902308",
    "current": [
      "401902308",
      "2027-01-02T18:00:00Z",
      "Ole Miss Rebels",
      "Georgia Bulldogs"
    ],
    "proposed": [
      "401902308",
      "2027-01-02T18:00Z",
      "Ole Miss Rebels",
      "Georgia Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918104",
    "current": [
      "401918104",
      "2027-01-02T18:00:00Z",
      "NC State Wolfpack",
      "Clemson Tigers"
    ],
    "proposed": [
      "401918104",
      "2027-01-02T18:00Z",
      "NC State Wolfpack",
      "Clemson Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922776",
    "current": [
      "401922776",
      "2027-01-02T18:30:00Z",
      "Kansas Jayhawks",
      "West Virginia Mountaineers"
    ],
    "proposed": [
      "401922776",
      "2027-01-02T18:30Z",
      "Kansas Jayhawks",
      "West Virginia Mountaineers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902309",
    "current": [
      "401902309",
      "2027-01-02T19:00:00Z",
      "Tennessee Volunteers",
      "Vanderbilt Commodores"
    ],
    "proposed": [
      "401902309",
      "2027-01-02T19:00Z",
      "Tennessee Volunteers",
      "Vanderbilt Commodores"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921782",
    "current": [
      "401921782",
      "2027-01-02T19:00:00Z",
      "Indiana Hoosiers",
      "USC Trojans"
    ],
    "proposed": [
      "401921782",
      "2027-01-02T19:00Z",
      "Indiana Hoosiers",
      "USC Trojans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918103",
    "current": [
      "401918103",
      "2027-01-02T19:00:00Z",
      "Pittsburgh Panthers",
      "Miami Hurricanes"
    ],
    "proposed": [
      "401918103",
      "2027-01-02T19:00Z",
      "Pittsburgh Panthers",
      "Miami Hurricanes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927638",
    "current": [
      "401927638",
      "2027-01-02T19:00:00Z",
      "Temple Owls",
      "UTSA Roadrunners"
    ],
    "proposed": [
      "401927638",
      "2027-01-02T19:00Z",
      "Temple Owls",
      "UTSA Roadrunners"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922528",
    "current": [
      "401922528",
      "2027-01-02T19:00:00Z",
      "Northern Iowa Panthers",
      "Evansville Purple Aces"
    ],
    "proposed": [
      "401922528",
      "2027-01-02T19:00Z",
      "Northern Iowa Panthers",
      "Evansville Purple Aces"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921897",
    "current": [
      "401921897",
      "2027-01-02T19:00:00Z",
      "Penn State Nittany Lions",
      "Oregon Ducks"
    ],
    "proposed": [
      "401921897",
      "2027-01-02T19:00Z",
      "Penn State Nittany Lions",
      "Oregon Ducks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921895",
    "current": [
      "401921895",
      "2027-01-02T19:00:00Z",
      "Michigan Wolverines",
      "Washington Huskies"
    ],
    "proposed": [
      "401921895",
      "2027-01-02T19:00Z",
      "Michigan Wolverines",
      "Washington Huskies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920584",
    "current": [
      "401920584",
      "2027-01-02T19:00:00Z",
      "DePaul Blue Demons",
      "Providence Friars"
    ],
    "proposed": [
      "401920584",
      "2027-01-02T19:00Z",
      "DePaul Blue Demons",
      "Providence Friars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911073",
    "current": [
      "401911073",
      "2027-01-02T19:00:00Z",
      "Bowling Green Falcons",
      "Ohio Bobcats"
    ],
    "proposed": [
      "401911073",
      "2027-01-02T19:00Z",
      "Bowling Green Falcons",
      "Ohio Bobcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911072",
    "current": [
      "401911072",
      "2027-01-02T19:00:00Z",
      "Akron Zips",
      "Western Michigan Broncos"
    ],
    "proposed": [
      "401911072",
      "2027-01-02T19:00Z",
      "Akron Zips",
      "Western Michigan Broncos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911071",
    "current": [
      "401911071",
      "2027-01-02T19:00:00Z",
      "Miami (OH) RedHawks",
      "Eastern Michigan Eagles"
    ],
    "proposed": [
      "401911071",
      "2027-01-02T19:00Z",
      "Miami (OH) RedHawks",
      "Eastern Michigan Eagles"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911070",
    "current": [
      "401911070",
      "2027-01-02T19:00:00Z",
      "Kent State Golden Flashes",
      "Buffalo Bulls"
    ],
    "proposed": [
      "401911070",
      "2027-01-02T19:00Z",
      "Kent State Golden Flashes",
      "Buffalo Bulls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911069",
    "current": [
      "401911069",
      "2027-01-02T19:00:00Z",
      "Massachusetts Minutemen",
      "Ball State Cardinals"
    ],
    "proposed": [
      "401911069",
      "2027-01-02T19:00Z",
      "Massachusetts Minutemen",
      "Ball State Cardinals"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918100",
    "current": [
      "401918100",
      "2027-01-02T19:15:00Z",
      "Duke Blue Devils",
      "California Golden Bears"
    ],
    "proposed": [
      "401918100",
      "2027-01-02T19:15Z",
      "Duke Blue Devils",
      "California Golden Bears"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927216",
    "current": [
      "401927216",
      "2027-01-02T19:30:00Z",
      "Davidson Wildcats",
      "Dayton Flyers"
    ],
    "proposed": [
      "401927216",
      "2027-01-02T19:30Z",
      "Davidson Wildcats",
      "Dayton Flyers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922530",
    "current": [
      "401922530",
      "2027-01-02T20:00:00Z",
      "Valparaiso Beacons",
      "Southern Illinois Salukis"
    ],
    "proposed": [
      "401922530",
      "2027-01-02T20:00Z",
      "Valparaiso Beacons",
      "Southern Illinois Salukis"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911074",
    "current": [
      "401911074",
      "2027-01-02T20:00:00Z",
      "Central Michigan Chippewas",
      "Toledo Rockets"
    ],
    "proposed": [
      "401911074",
      "2027-01-02T20:00Z",
      "Central Michigan Chippewas",
      "Toledo Rockets"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902304",
    "current": [
      "401902304",
      "2027-01-02T20:30:00Z",
      "LSU Tigers",
      "South Carolina Gamecocks"
    ],
    "proposed": [
      "401902304",
      "2027-01-02T20:30Z",
      "LSU Tigers",
      "South Carolina Gamecocks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918106",
    "current": [
      "401918106",
      "2027-01-02T20:30:00Z",
      "Wake Forest Demon Deacons",
      "Virginia Tech Hokies"
    ],
    "proposed": [
      "401918106",
      "2027-01-02T20:30Z",
      "Wake Forest Demon Deacons",
      "Virginia Tech Hokies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921896",
    "current": [
      "401921896",
      "2027-01-02T20:45:00Z",
      "Nebraska Cornhuskers",
      "Michigan State Spartans"
    ],
    "proposed": [
      "401921896",
      "2027-01-02T20:45Z",
      "Nebraska Cornhuskers",
      "Michigan State Spartans"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927637",
    "current": [
      "401927637",
      "2027-01-02T21:00:00Z",
      "UAB Blazers",
      "East Carolina Pirates"
    ],
    "proposed": [
      "401927637",
      "2027-01-02T21:00Z",
      "UAB Blazers",
      "East Carolina Pirates"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927222",
    "current": [
      "401927222",
      "2027-01-02T21:00:00Z",
      "Saint Louis Billikens",
      "St. Bonaventure Bonnies"
    ],
    "proposed": [
      "401927222",
      "2027-01-02T21:00Z",
      "Saint Louis Billikens",
      "St. Bonaventure Bonnies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927221",
    "current": [
      "401927221",
      "2027-01-02T21:00:00Z",
      "George Washington Revolutionaries",
      "Saint Joseph's Hawks"
    ],
    "proposed": [
      "401927221",
      "2027-01-02T21:00Z",
      "George Washington Revolutionaries",
      "Saint Joseph's Hawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927218",
    "current": [
      "401927218",
      "2027-01-02T21:00:00Z",
      "La Salle Explorers",
      "Fordham Rams"
    ],
    "proposed": [
      "401927218",
      "2027-01-02T21:00Z",
      "La Salle Explorers",
      "Fordham Rams"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922775",
    "current": [
      "401922775",
      "2027-01-02T21:00:00Z",
      "UCF Knights",
      "Utah Utes"
    ],
    "proposed": [
      "401922775",
      "2027-01-02T21:00Z",
      "UCF Knights",
      "Utah Utes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918107",
    "current": [
      "401918107",
      "2027-01-02T21:00:00Z",
      "Boston College Eagles",
      "North Carolina Tar Heels"
    ],
    "proposed": [
      "401918107",
      "2027-01-02T21:00Z",
      "Boston College Eagles",
      "North Carolina Tar Heels"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902303",
    "current": [
      "401902303",
      "2027-01-02T21:00:00Z",
      "Arkansas Razorbacks",
      "Missouri Tigers"
    ],
    "proposed": [
      "401902303",
      "2027-01-02T21:00Z",
      "Arkansas Razorbacks",
      "Missouri Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927219",
    "current": [
      "401927219",
      "2027-01-02T21:30:00Z",
      "Rhode Island Rams",
      "George Mason Patriots"
    ],
    "proposed": [
      "401927219",
      "2027-01-02T21:30Z",
      "Rhode Island Rams",
      "George Mason Patriots"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922529",
    "current": [
      "401922529",
      "2027-01-02T22:00:00Z",
      "Illinois State Redbirds",
      "Indiana State Sycamores"
    ],
    "proposed": [
      "401922529",
      "2027-01-02T22:00Z",
      "Illinois State Redbirds",
      "Indiana State Sycamores"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902310",
    "current": [
      "401902310",
      "2027-01-02T23:00:00Z",
      "Texas Longhorns",
      "Florida Gators"
    ],
    "proposed": [
      "401902310",
      "2027-01-02T23:00Z",
      "Texas Longhorns",
      "Florida Gators"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921894",
    "current": [
      "401921894",
      "2027-01-02T23:00:00Z",
      "Maryland Terrapins",
      "UCLA Bruins"
    ],
    "proposed": [
      "401921894",
      "2027-01-02T23:00Z",
      "Maryland Terrapins",
      "UCLA Bruins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918102",
    "current": [
      "401918102",
      "2027-01-02T23:00:00Z",
      "Virginia Cavaliers",
      "SMU Mustangs"
    ],
    "proposed": [
      "401918102",
      "2027-01-02T23:00Z",
      "Virginia Cavaliers",
      "SMU Mustangs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927220",
    "current": [
      "401927220",
      "2027-01-02T23:00:00Z",
      "Richmond Spiders",
      "Loyola Chicago Ramblers"
    ],
    "proposed": [
      "401927220",
      "2027-01-02T23:00Z",
      "Richmond Spiders",
      "Loyola Chicago Ramblers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401918101",
    "current": [
      "401918101",
      "2027-01-02T23:00:00Z",
      "Louisville Cardinals",
      "Stanford Cardinal"
    ],
    "proposed": [
      "401918101",
      "2027-01-02T23:00Z",
      "Louisville Cardinals",
      "Stanford Cardinal"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902305",
    "current": [
      "401902305",
      "2027-01-02T23:00:00Z",
      "Mississippi State Bulldogs",
      "Alabama Crimson Tide"
    ],
    "proposed": [
      "401902305",
      "2027-01-02T23:00Z",
      "Mississippi State Bulldogs",
      "Alabama Crimson Tide"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401929178",
    "current": [
      "401929178",
      "2027-01-02T23:30:00Z",
      "Colorado State Rams",
      "CSU Pueblo Thunderwolves"
    ],
    "proposed": [
      "401929178",
      "2027-01-02T23:30Z",
      "Colorado State Rams",
      "CSU Pueblo Thunderwolves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927217",
    "current": [
      "401927217",
      "2027-01-02T17:30:00Z",
      "VCU Rams",
      "Duquesne Dukes"
    ],
    "proposed": [
      "401927217",
      "2027-01-03T00:00Z",
      "VCU Rams",
      "Duquesne Dukes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "missing independent reconciliation",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917599",
    "current": [
      "401917599",
      "2027-01-03T00:00:00Z",
      "San Francisco Dons",
      "Denver Pioneers"
    ],
    "proposed": [
      "401917599",
      "2027-01-03T00:00Z",
      "San Francisco Dons",
      "Denver Pioneers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917597",
    "current": [
      "401917597",
      "2027-01-03T00:00:00Z",
      "Pacific Tigers",
      "Santa Clara Broncos"
    ],
    "proposed": [
      "401917597",
      "2027-01-03T00:00Z",
      "Pacific Tigers",
      "Santa Clara Broncos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921836",
    "current": [
      "401921836",
      "2027-01-03T01:00:00Z",
      "Wisconsin Badgers",
      "Illinois Fighting Illini"
    ],
    "proposed": [
      "401921836",
      "2027-01-03T01:00Z",
      "Wisconsin Badgers",
      "Illinois Fighting Illini"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922773",
    "current": [
      "401922773",
      "2027-01-03T01:00:00Z",
      "Houston Cougars",
      "TCU Horned Frogs"
    ],
    "proposed": [
      "401922773",
      "2027-01-03T01:00Z",
      "Houston Cougars",
      "TCU Horned Frogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922769",
    "current": [
      "401922769",
      "2027-01-03T01:00:00Z",
      "Iowa State Cyclones",
      "Arizona Wildcats"
    ],
    "proposed": [
      "401922769",
      "2027-01-03T01:00Z",
      "Iowa State Cyclones",
      "Arizona Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401924917",
    "current": [
      "401924917",
      "2027-01-03T01:00:00Z",
      "UNLV Rebels",
      "North Dakota Fighting Hawks"
    ],
    "proposed": [
      "401924917",
      "2027-01-03T01:00Z",
      "UNLV Rebels",
      "North Dakota Fighting Hawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922771",
    "current": [
      "401922771",
      "2027-01-03T01:00:00Z",
      "Oklahoma State Cowboys",
      "Colorado Buffaloes"
    ],
    "proposed": [
      "401922771",
      "2027-01-03T01:00Z",
      "Oklahoma State Cowboys",
      "Colorado Buffaloes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917598",
    "current": [
      "401917598",
      "2027-01-03T01:00:00Z",
      "Portland Pilots",
      "Pepperdine Waves"
    ],
    "proposed": [
      "401917598",
      "2027-01-03T01:00Z",
      "Portland Pilots",
      "Pepperdine Waves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911537",
    "current": [
      "401911537",
      "2027-01-03T01:00:00Z",
      "UTEP Miners",
      "New Mexico Lobos"
    ],
    "proposed": [
      "401911537",
      "2027-01-03T01:00Z",
      "UTEP Miners",
      "New Mexico Lobos"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911403",
    "current": [
      "401911403",
      "2027-01-03T01:00:00Z",
      "UC Davis Aggies",
      "Grand Canyon Lopes"
    ],
    "proposed": [
      "401911403",
      "2027-01-03T01:00Z",
      "UC Davis Aggies",
      "Grand Canyon Lopes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401911438",
    "current": [
      "401911438",
      "2027-01-03T01:15:00Z",
      "Wyoming Cowboys",
      "Nevada Wolf Pack"
    ],
    "proposed": [
      "401911438",
      "2027-01-03T01:15Z",
      "Wyoming Cowboys",
      "Nevada Wolf Pack"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401902307",
    "current": [
      "401902307",
      "2027-01-03T01:30:00Z",
      "Texas A&M Aggies",
      "Auburn Tigers"
    ],
    "proposed": [
      "401902307",
      "2027-01-03T01:30Z",
      "Texas A&M Aggies",
      "Auburn Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401922770",
    "current": [
      "401922770",
      "2027-01-03T03:00:00Z",
      "Arizona State Sun Devils",
      "BYU Cougars"
    ],
    "proposed": [
      "401922770",
      "2027-01-03T03:00Z",
      "Arizona State Sun Devils",
      "BYU Cougars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917596",
    "current": [
      "401917596",
      "2027-01-03T03:00:00Z",
      "Seattle U Redhawks",
      "Loyola Marymount Lions"
    ],
    "proposed": [
      "401917596",
      "2027-01-03T03:00Z",
      "Seattle U Redhawks",
      "Loyola Marymount Lions"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401917595",
    "current": [
      "401917595",
      "2027-01-03T03:00:00Z",
      "Saint Mary's Gaels",
      "San Diego Toreros"
    ],
    "proposed": [
      "401917595",
      "2027-01-03T03:00Z",
      "Saint Mary's Gaels",
      "San Diego Toreros"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920588",
    "current": [
      "401920588",
      "2027-01-03T17:00:00Z",
      "Georgetown Hoyas",
      "Villanova Wildcats"
    ],
    "proposed": [
      "401920588",
      "2027-01-03T17:00Z",
      "Georgetown Hoyas",
      "Villanova Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927641",
    "current": [
      "401927641",
      "2027-01-03T18:00:00Z",
      "South Florida Bulls",
      "Memphis Tigers"
    ],
    "proposed": [
      "401927641",
      "2027-01-03T18:00Z",
      "South Florida Bulls",
      "Memphis Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920586",
    "current": [
      "401920586",
      "2027-01-03T19:00:00Z",
      "Creighton Bluejays",
      "UConn Huskies"
    ],
    "proposed": [
      "401920586",
      "2027-01-03T19:00Z",
      "Creighton Bluejays",
      "UConn Huskies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927640",
    "current": [
      "401927640",
      "2027-01-03T19:00:00Z",
      "Tulsa Golden Hurricane",
      "Florida Atlantic Owls"
    ],
    "proposed": [
      "401927640",
      "2027-01-03T19:00Z",
      "Tulsa Golden Hurricane",
      "Florida Atlantic Owls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927639",
    "current": [
      "401927639",
      "2027-01-03T20:00:00Z",
      "Charlotte 49ers",
      "Wichita State Shockers"
    ],
    "proposed": [
      "401927639",
      "2027-01-03T20:00Z",
      "Charlotte 49ers",
      "Wichita State Shockers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927754",
    "current": [
      "401927754",
      "2027-01-03T21:00:00Z",
      "Fresno State Bulldogs",
      "Washington State Cougars"
    ],
    "proposed": [
      "401927754",
      "2027-01-03T21:00Z",
      "Fresno State Bulldogs",
      "Washington State Cougars"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401920587",
    "current": [
      "401920587",
      "2027-01-03T22:00:00Z",
      "Butler Bulldogs",
      "St. John's Red Storm"
    ],
    "proposed": [
      "401920587",
      "2027-01-03T22:00Z",
      "Butler Bulldogs",
      "St. John's Red Storm"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401927642",
    "current": [
      "401927642",
      "2027-01-03T22:00:00Z",
      "Tulane Green Wave",
      "Rice Owls"
    ],
    "proposed": [
      "401927642",
      "2027-01-03T22:00Z",
      "Tulane Green Wave",
      "Rice Owls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  },
  {
    "id": "401921899",
    "current": [
      "401921899",
      "2027-01-04T00:30:00Z",
      "Northwestern Wildcats",
      "Minnesota Golden Gophers"
    ],
    "proposed": [
      "401921899",
      "2027-01-04T00:30Z",
      "Northwestern Wildcats",
      "Minnesota Golden Gophers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270103&groups=50&limit=1000",
    "decision": "unchanged provider screening",
    "retrieved": "2026-12-21",
    "publication": "unspecified"
  }
]
```

Validation passed sequentially: `pnpm --filter @dtpt/core build`, `pnpm --filter @dtpt/data typecheck`, `pnpm --filter @dtpt/data test` (100 passed, 2 skipped), `pnpm lint`, `pnpm --filter @dtpt/data build`, `pnpm --filter @dtpt/api build`, `pnpm --filter @dtpt/jobs build`, `pnpm typecheck`. Optional database integration tests skipped without test database configuration. Initial build failed for missing dependencies; frozen-lockfile install resolved it. No CI result implied.
