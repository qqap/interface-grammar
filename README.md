# interface-grammar

A skill for designing and auditing user interfaces **concept-first**: write the object model and verb grammar, then derive spatial model, motion and signifiers from it. Widgets come last, and only from the grammar.

Built from ten primary sources on interaction design, conceptual modelling and interface physics (see `sources/PROVENANCE.md`). Distilled into `references/`, with templates in `assets/` and a grammar validator in `scripts/`.

## Why

Most bad interfaces are layer-three artifacts with no layer one underneath: widgets arranged by habit, each screen inventing its own nouns. The fix is not more polish. It is a written grammar — objects with one purpose each, relationships with cardinality, verbs with preconditions and result states — and a rule that every visible pattern must trace back to a grammar row.

## Use

```
/skill:interface-grammar design the archive view for project X
```

The skill walks: frame and posture → concept inventory (ORCA) → noun and verb grammars → z-axis stations → motion spec → signifiers → state and synchronization → independence pass → audit.

Artifacts, not prose: `spec.md`, `orca.csv`, `object-action-matrix.csv`, `motion-spec.md`, `posture-sheet.md`, audit table. Validate at any point with:

```
node scripts/validate.mjs <your-spec-dir>
```

## Install

```
ln -s "$PWD" ~/.agents/skills/interface-grammar
```

Then `/reload` in pi. The skill is also discoverable anywhere this directory sits under a skills path.

## Layout

| Path | Contents |
|---|---|
| `SKILL.md` | Routing description, hard rules, workflow, output contract |
| `references/00-grammar-to-patterns.md` | The mapping from grammar facts to patterns |
| `references/01…11` | One distilled reference per source, plus the review checklist |
| `assets/` | ORCA sheet, object-action matrix, posture sheet, motion spec, spec skeleton |
| `scripts/validate.mjs` | Grammar and signifier linter |
| `sources/` | Original material: PDFs, HTML captures, OCR text, provenance |

## Lineage

Alan Cooper's posture, Daniel Rosenberg's semantics, Daniel Jackson's concepts, Johnson & Henderson's models, Sophia Prater's ORCA, Apple's material and fluidity work, Shneiderman's direct manipulation, Norman's signifiers. Reading order is in `SKILL.md`.

Selection credit: the source list follows Maggie Appleton's reading list for thinking about interfaces as grammars. The distillation, workflow and validator are original.

## Licence

Skill text: MIT. Sources keep their own terms — see `sources/PROVENANCE.md`.

Book PDFs under `sources/raw/` are personal-use copies pulled from Anna's Archive and the authors' own pages; they are included for reference, not as a redistribution claim. `references/*.md` quote them briefly for criticism and teaching.
