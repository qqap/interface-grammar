# Grammar to patterns

Pattern choice is a function of grammar. Once the object model and verb grammar exist, spatial model, motion and signifiers follow by rule, not by taste. This file is the mapping. Read it at step 4; cite it when justifying a pattern.

## The mapping

| Grammar fact | Consequence at layer 3 |
|---|---|
| Object is a container the user returns to | Gets its own station in the persistent functional layer, a stable address, and a return path |
| Object is an instance inside a collection | Never gets persistent chrome; exists in the content layer, addressed by selection |
| Relationship 1:n, navigation-dominant | Bidirectional nesting; the child carries a link to its parent, the parent shows a count/peek not a full list |
| Relationship n:m | Needs an explicit join object with its own verbs; anything else leaks edges into both sides |
| CTA is reversible and cheap | No confirmation; signifier inline; undo window instead |
| CTA is irreversible or destructive | Modal signifier that states the consequence and the object name; motion isolates the object |
| CTA is frequent | Static signifier in the functional layer, never behind hover |
| Attribute is metadata (sort/filter) | Column, chip or badge, monospaced alignment; never a text paragraph |
| Attribute is core content | Occupies the object's content body with reading measure and hierarchy |
| Object is transient (badge, toast, HUD) | Highest z station, thinnest, no shadow of its own, self-dismissing |
| Object is sovereign (document, canvas) | Lowest z station above content, widest, persistent, owns scroll |
| Two actions conflict on one target | Precondition split in the verb grammar before any UI is drawn |

## Sparse grid: reading the matrix

The object-action matrix is a grid of objects × verbs. Read its shape, not just its cells:

- **Dense row** — an object with many verbs is doing several jobs. Split it, or introduce a sub-object.
- **Dense column** — a verb touching many objects is a system action, not an object action. Give it a global station or a command entry and stop repeating its button.
- **Empty row** — an object with one verb is furniture; either give it a lifecycle (states + verbs) or fold it into a neighbour.
- **Diagonal runs** — same verb, same shape, repeated per object: build one component whose target is a parameter.
- **Holes** — a state with no exit verb is a trap; a verb with no state is a decoration.

A sparse grid is not a defect in itself; a grid with no discernible shape is. Rosenberg's point is that arrangement carries cognitive load: identical shapes read as a system, ad-hoc shape reads as remembered trivia.

## Nouns before views

A view is a rendering of an object, never an object. Calendar, map, gallery, table are views of Event, Place, Item. If the model contains "Calendar", every future feature inherits calendar-ness. Model the Event; let Calendar be one view among several.

## Relation to layout

Layout resolves *simultaneity*: which objects are visible at once and in which station. It does not resolve *belonging*. Do not discover the model while arranging boxes — at that point a stray div becomes a concept.

## Relation to motion

Motion states causality. The object that changes is the object that moves; anything that moves without changing is decoration. Because motion implies causality, an un-motioned state change reads as a teleport and breaks object permanence: give the object an exit path equal to its entry path.

## Relation to signifiers

A signifier is the compressed form of a verb grammar row: target, precondition, consequence. Compress to taste; never compress the target out. "Delete" without its object is a signifier that lies most of the time it is shown.

## Worked micro-example

Grammar: `Asset` (purpose: a file the project holds), relationship `Project holds Asset 1:n`, verb `archive Asset` (precondition `state==active`, result `archived`, reversible).

- Station: `Asset` is an instance → content layer, selection-addressed. No persistent chrome.
- Signifier: dashed border on hover, plus an `Archive` entry in the selection command bar (frequent across objects → system station).
- Motion: asset collapses to a 32px badge in the `Archived` shelf; exit path reverses on unarchive.
- No confirmation: reversible, so undo toast instead.
- Matrix effect: `Archive` appears on Asset, Capture and Note → one component, target as parameter.

Every choice above is derivative. If a pattern cannot be traced to a grammar row, it is decoration and belongs in the audit.
