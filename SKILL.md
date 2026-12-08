---
name: interface-grammar
description: Design or repair a user interface by first writing its concept grammar (objects, relationships, actions, attributes) and only then its patterns (spatial model, motion, signifiers, posture). Use for app/site UI design, redesigns, feature specs, interaction reviews, or when a UI feels like widget soup.
license: MIT
metadata:
  version: 1.0.0
  lineage: concept-model-first interface design, after Jackson, Rosenberg, Johnson & Henderson, Prater, Apple, Shneiderman, Norman, Cooper
---

# Interface grammar

An interface is a grammar before it is a screen. Layer one is the **conceptual model**: which objects exist, how they relate, what actions each admits, which attributes they carry. Layer two is the **interaction grammar**: the verbs, states and transitions those objects have. Layer three is **pattern**: space, motion, signifiers, chrome. Almost every bad interface is a layer-three artifact with no layer one underneath: widgets arranged by habit, each screen inventing its own nouns.

This skill forces layer one first, then builds layer three from it. It applies to a new design and, equally, to a redesign or a review — for those, run the same steps against the existing interface and diff.

## Read first

| File | Why |
|---|---|
| `references/00-grammar-to-patterns.md` | The spine: how a grammar becomes patterns. Read before step 4. |
| `references/01-the-essence-of-software.md` | Concepts: purpose, state, action, operational principle, synchronization, independence. Read before step 1. |
| `references/02-semantic-interaction-design.md` | Object-action matrix, sparse-grid cognitive load, verbs as the design surface. Read before step 2. |
| `references/03-conceptual-models.md` | Why the model excludes layout and widgets; how users' models form. |
| `references/04-orca-ooux.md` | ORCA inventory: objects, relationships, CTAs, attributes. |
| `references/05-material-environment.md` | z-axis stations, light and shadow, elevation semantics. |
| `references/06-fluid-interfaces.md` | Responsive, interruptible, redirectable motion. |
| `references/07-liquid-glass.md` | Functional layer floating above content; chrome as a budget. |
| `references/08-direct-manipulation.md` | Directness: objects represented continuously, actions reversible, no syntax. |
| `references/09-affordances-and-signifiers.md` | Affordance vs signifier, discoverability, error as model failure. |
| `references/10-application-posture.md` | Sovereign vs transient posture and the resulting chrome budget. |
| `references/11-review-checklist.md` | The audit pass. Read before step 9. |

Copy templates from `assets/` into the project as you go: `orca.csv`, `object-action-matrix.csv`, `motion-spec.md`, `posture-sheet.md`, `spec.md`.

## Hard rules

1. **No widgets until the object model exists.** A component may only appear in step 4 or later.
2. **Every action names its object.** "Save" is not an action; "commit draft to library" is. An action with no object is a button looking for a noun.
3. **Every object has one purpose**, statable in one sentence, and its state is enumerable.
4. **Every attribute belongs to exactly one object.** An attribute serving two objects is a missing relationship.
5. **One concept, one home.** If the same concept is edited on three screens with three different vocabularies, one vocabulary wins and the others alias to it.
6. **Signifiers are budgeted like chrome.** Every visible affordance costs attention; name the discovery path for each action or delete the action.
7. **Motion is interruptible or it is decoration.** Anything that moves must accept new input mid-flight and land in a state the user chose.
8. **Posture before chrome.** Decide sovereign vs transient first; it caps how much chrome the design may spend.
9. **Reversibility beats confirmation.** Prefer undo of a reversible action over a modal that asks permission.
10. **Model failure is the default diagnosis.** When the user errs, assume the model was unclear before assuming carelessness.

## Workflow

### 1. Frame

Write four lines: purpose of the tool, primary actor, what the actor is sovereign over, what must never surprise them. Then pick a posture in `assets/posture-sheet.md` (sovereign, transient, daemonic, auxiliary — definitions in `references/10-application-posture.md`). Posture caps the chrome budget: sovereign surfaces may spend persistent chrome, transient surfaces spend almost none.

If the actor cannot be named, stop; there is no design yet.

### 2. Concept inventory (ORCA)

Fill `assets/orca.csv` — the four columns are **O**bjects, **R**elationships, **C**alls-to-action, **A**ttributes. Rules of the form:

- Objects are nouns the user can point at and manipulate, each with a purpose line.
- Relationships are first-class rows, with direction and cardinality.
- CTAs are verbs targeting an object, with a precondition and a resulting state.
- Attributes are properties of exactly one object, with type and editability.

Never write a screen name in this file. When done, every row of `assets/object-action-matrix.csv` must trace to a real object and a real CTA.

### 3. Grammars

Two artifacts, both text:

- **Noun grammar** — per object: name, purpose, states, attributes, invariants, which relationships it participates in.
- **Verb grammar** — per CTA: target object, precondition, transition, result state, reversibility, signifier.

This is where semantic rigor beats visual polish. Sparse verbs are a design smell: an object with one verb is furniture, an object with fifteen verbs needs sub-objects. See `references/02-semantic-interaction-design.md` for the sparse-grid reading.

### 4. Spatial model

Give each object a z-axis station and a thickness ("1dp" thin vs "sheet"), pick a light source and keep it fixed, and state what elevation *means* (what floats is what is temporary or global). Follow `references/05-material-environment.md` and `references/07-liquid-glass.md`: the functional layer floats above content; content never floats above the functional layer.

Write the station table into `assets/spec.md`. Any object without a station is undeclared.

### 5. Motion

Spec motion per verb in `assets/motion-spec.md`: what responds, what is interruptible, what is redirectable, what the settle state is. Every transition must name its reverse. `references/06-fluid-interfaces.md` is the source of truth; a transition that cannot be redirected mid-flight is a cutscene.

### 6. Signifiers

For each CTA, name the signifier and the discovery path (visible affordance, hover/press state, progressive disclosure, or command palette entry). Concepts Map: affordance = what is possible; signifier = how it is discovered (`references/09-affordances-and-signifiers.md`). Actions with no signifier either get one or move to step 3's delete list.

### 7. State and synchronization

Per object, enumerate states and the sync rules between copies of it. Name the **operational principle**: the story of how the user gets from intent to result through the states. Write invariants that must hold under concurrent edit. Follow `references/01-the-essence-of-software.md`; if two concepts must always change together, they are one concept or they need an explicit synchronization rule.

### 8. Independence and composability pass

For each concept ask: can it be removed without breaking the others? Can it be added without editing every neighbour? Concepts that fail both are fused; split them. Check that every concept's purpose is single, and that each of the four ORCA columns survives the split.

### 9. Audit

Run `references/11-review-checklist.md` end to end on the spec, then on a rendering. Fix layer-one defects before layer-three ones. Report findings as: defect → which layer → rule violated → fix.

## Output contract

Deliverables are `spec.md`, `orca.csv`, `object-action-matrix.csv`, `motion-spec.md`, `posture-sheet.md`, and the audit table. Prose is secondary; if a claim is not in an artifact it does not exist. Keep vocabulary identical across artifacts — aliases are defects, logged in the audit.

## When to break the rules

Two escapes, both explicit:

- **Grammar is emergent.** In exploratory tools the object model is discovered by the user; ship a probe surface plus a promotion path from ad-hoc to first-class object, and say so in the spec.
- **Latency beats grammar.** For a one-shot transient task, a single-purpose flow may inline four concepts. Record the debt in the audit with a revisit trigger.
