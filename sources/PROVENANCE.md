# Provenance

Source selection follows Maggie Appleton's reading list on thinking about interfaces as grammars (X, 25 Nov 2026). Retrieval: 7–8 Dec 2026.

| # | Work | Retrieved from | Form | Terms |
|---|---|---|---|---|
| 01 | Daniel Jackson, *The Essence of Software* (Princeton, 2021) | essenceofsoftware.com tutorials + book via Anna's Archive | HTML captures, PDF | Author site free; book via shadow library |
| 02 | Daniel Rosenberg, *UX Magic* (2020) | Anna's Archive | PDF | Shadow library |
| 03 | Johnson & Henderson, *Conceptual Models* | Anna's Archive, plus author/interaction summaries | PDF | Shadow library |
| 04 | Sophia Prater, OOUX / ORCA | ooux.com articles, manifesto, what-is page | HTML | Free |
| 05 | Material Design 1, Environment | m1.material.io | HTML | Apache-2.0-ish, free |
| 06 | Apple, *Designing Fluid Interfaces* (WWDC18) | developer.apple.com | HTML transcript | Free to read |
| 07 | Apple, *Liquid Glass* (WWDC25) + HIG Materials | developer.apple.com | HTML transcripts | Free to read |
| 08 | Ben Shneiderman, *Direct Manipulation* (1983) | cs.umd.edu/~ben | PDF | Author-hosted |
| 09 | Don Norman, *The Design of Everyday Things* (rev. ed.) | archive.org item `the-design-of-everything-things_202512` — actually `the-design-of-everyday-things_202512` | PDF + OCR text | Lending copy, public OCR |
| 10 | Alan Cooper, *About Face* 4e, ch. 9 Platform and Posture | Anna's Archive | PDF + chapter text | Shadow library |

## Notes on capture

- `sources/raw/` holds exactly what was fetched; `sources/text/` holds extracted text used for distillation.
- Shadow-library PDFs are personal-use copies, not redistributable as such.
- The Anna's Archive slow-download path is rate-limited to roughly one concurrent download per IP; each fetch is retried until the byte count matches `Content-Length`.
- `tmp-anna-dl/` is a third-party downloader checkout used for reference and is not part of the skill.

## Distillation

`references/*.md` were produced by chunked summarisation of `sources/text/` with explicit section schemas (core claim, mechanism, vocabulary, design moves, failure modes, quotes), then edited for consistency of vocabulary with `SKILL.md`. Reference 00, 11 and `SKILL.md` are original synthesis; 03 and 10 are grounded distillations plus original checklists.
