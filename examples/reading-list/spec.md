# Reading list spec

## Frame
- Purpose: track reading state and shelves
- Actor: single reader, own device
- Sovereign over: shelf structure, notes, order
- Never surprise: note loss, reordering
- Posture: sovereign

## Noun grammar
### Book
- purpose: a volume the reader tracks
- states: queued → reading → finished | dropped; deleted after 30 days
- attributes: title, author, state
- invariants: state ∈ enum; deletion only from a closed state
- relationships: carries Note (1:n); participates in Placement (n:m via Placement)

### Shelf
- purpose: a named grouping maintained over time
- states: empty, populated
- attributes: name
- invariants: delete only while empty
- relationships: holds Book through Placement

### Placement
- purpose: one book sitting on one shelf
- states: settled
- invariants: exactly one book and one shelf
- relationships: 1:1 to Book, 1:1 to Shelf

### Note
- purpose: a remark attached to one book
- states: created
- attributes: body
- invariants: one book; editable without state change

## Verb grammar
### finish Book
- precondition: state == reading · transition: reading → finished · reversibility: reopen · signifier: checkbox tick

### drop Book
- precondition: state == reading · transition: reading → dropped · reversibility: resume · signifier: labelled overflow entry

### reopen Book
- precondition: state ∈ {finished, dropped} · transition: closed → reading · reversibility: finish/drop again · signifier: dimmed row

### delete Book
- precondition: state ∈ {finished, dropped} · transition: → deleted (30-day grace) · reversibility: undo · signifier: strikethrough + confirm

### move Placement
- precondition: settled · transition: settled → settled · reversibility: move back · signifier: drag handle

### create Shelf / delete Shelf
- preconditions: valid name / shelf empty · transitions: → created / → deleted · signifiers: rail foot button / rail row trash

### add Note
- precondition: book.state == reading · transition: → created · reversibility: delete note · signifier: margin icon

## Z-axis stations
| object | station | thickness | light |
|---|---|---|---|
| Note | content +1 | 1dp | key light fixed top-left |
| Book row | content 0 | 1dp | inherits shelf |
| Shelf rail | functional +2 | sheet | soft ambient, no cast |
| Undo toast | transient +3 | 1dp | none |

## Meaning of elevation
The functional layer (rail) floats above content and never scrolls with it. The toast is the only transient above the functional layer; nothing else may outrank the rail.

## Synchronization rules
On delete Book: cascade delete its Notes, remove its Placement, decrement both counters. On delete Shelf: refuse while placements exist.

## Operational principle
The reader opens the queue, ticks off what they finished, drags a book to a shelf if it belongs to one, and writes a note when a line matters. Abandoning is one labelled step out of the queue, and undoing it puts the book back where it was.

## Known debt
| debt | closure trigger |
|---|---|
| No bulk move of placements | after 50 books |
| Delete has a 30-day grace but no restore UI | next release |
