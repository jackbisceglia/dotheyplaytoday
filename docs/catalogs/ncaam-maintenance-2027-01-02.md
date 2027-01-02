# NCAAM maintenance January 2, 2027

Base/head before edits: 80f0e93d9669720f839368bdb5c6299c6497b873. Branch chore/refresh-ncaam-schedule-23. Main fetched; merged #353 and #350 reviewed; no same-league open PR identified.

Partial verification: 301 supported-team provider entries screened January 2–15 Eastern. 227 agree with stored participants/start (provider comparison only); two verified corrections; 72 candidates remain uncorroborated. Preserve 158 subjects, 2154 events, existing identities and derived feeds. Revision 2027-01-02.1. No ranking changes.

Full ledger/raw responses: /tmp/ncaam-20270102. Unexamined candidates are pending research, not exhausted routes. Future/postseason and historical consolation completeness remain unverified. San José State–UNLV timeValid=false; withheld. Utah State official schedule returned a shell. No cancellation inferred from absence. Resume with Tennessee–Vanderbilt and Wake Forest–Virginia Tech then remaining ledger candidates.

## Verified ledger

```json
[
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
      "2027-01-02T19:00Z",
      "UAB Blazers",
      "East Carolina Pirates"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "retrieved": "2027-01-02",
    "publication": "unspecified",
    "decision": "verified correction",
    "official": "https://ecupirates.com/news/2027/1/1/mens-basketball-pirates-set-for-saturday-showdown-at-uab",
    "officialPublication": "2027-01-01",
    "claim": "Official preview explicitly 2 PM ET January 2 = 19:00 UTC; ESPN independently agrees."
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
      "2027-01-02T21:00Z",
      "Oklahoma Sooners",
      "Kentucky Wildcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "retrieved": "2027-01-02",
    "publication": "unspecified",
    "decision": "verified correction",
    "official": "https://soonersports.com/sports/mens-basketball/schedule",
    "claim": "Official schedule January 2 3 PM Norman local CST = 21:00 UTC; ESPN agrees."
  }
]
```

Validation: core build, data typecheck, data tests (100 passed, 2 optional integration tests skipped), pnpm lint and pnpm typecheck passed sequentially. Initial dependencies were missing; frozen-lockfile install resolved them. Workspace typecheck initially lacked generated modules; sequential data/API/jobs builds resolved that before the passing retry. No production integration performed.
