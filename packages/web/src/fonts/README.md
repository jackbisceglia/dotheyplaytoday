# Web fonts

Google Fonts' own subsets, served from our origin so the first paint waits for
no other host. Licensed under the SIL Open Font License, included per family.

| Family         | Source version | Kept                                      |
| -------------- | -------------- | ----------------------------------------- |
| Archivo        | v25            | upright, `wght=800:900`, `wdth=70:125`    |
| Inter          | v21            | upright, `wght=400:800`, every subset     |
| JetBrains Mono | v24            | weight 500, Latin only (counts and times) |

Google serves every axis in full, so Archivo and Inter were cut down with
`fonttools varLib.instancer <file> <axis limits>`. Using a weight, width or
italic outside these ranges needs new files. `styles/fonts.css` declares them.
