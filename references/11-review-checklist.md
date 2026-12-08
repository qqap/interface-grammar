# Review checklist

Run in order. Fix layer-one defects before layer-three defects; a pattern fixed on a broken model reverts. Every finding gets: **defect → layer → rule → fix**. Findings without a rule are opinions; mark them `OPT`.

## A. Grammar (layer 1)

1. Every object has a one-sentence purpose and it contains one purpose only.
2. Every attribute belongs to exactly one object.
3. Every relationship has direction and cardinality, and a join object where cardinality is n:m.
4. Every verb names its object and has precondition, transition, result state.
5. Every state has at least one exit verb; every verb ends in a state.
6. No view appears as an object (Calendar, Table, Map, Dashboard).
7. Vocabulary is identical across spec, matrix and rendering; list aliases.
8. Invariants exist for anything concurrently edited.
9. The operational principle reads without a diagram and names the user's intent.

## B. Independence (layer 1)

10. Removing any concept leaves the rest coherent.
11. Adding a concept needs no edit to neighbours, or the coupling is declared.
12. No concept carries a second concept's purpose "for convenience".

## C. Posture and chrome (layer 2.5)

13. Posture is declared and the chrome budget matches it.
14. Persistent regions are justified by frequent verbs, not by habit.
15. Sovereign surfaces do not spend modal budget on reversible actions.
16. Transient surfaces do not carry persistent navigation.

## D. Space (layer 3)

17. Every object has a z station and a thickness.
18. Light source is single and fixed.
19. Elevation means something specific and is documented.
20. Nothing in the content layer floats above the functional layer.

## E. Motion (layer 3)

21. Every transition has a reverse with a matching path.
22. Every transition is interruptible; those that are not are named.
23. Nothing animates without a trigger in the verb grammar.
24. Reduce-motion substitutes exist.
25. No transition exceeds 400 ms without a visible reason.

## F. Signifiers (layer 3)

26. Every verb has a signifier and a discovery path.
27. No signifier omits its target.
28. Affordances visible in the rendering equal affordances in the grammar (no live-looking dead thing, no dead-looking live thing).
29. Error states name the object, the violated precondition and the recovery.

## G. Directness (layer 3)

30. Objects are represented continuously; nothing vanishes between acts.
31. Manipulation targets the object under the pointer, not a remote panel.
32. Reversible actions are directly undoable, not confirmed.
33. No syntax is required where a direct manipulation exists.

## Closing

34. Count findings per layer. If layer 1 findings ≥ 3, repeat A before shipping any layer-3 fix.
35. Every `OPT` needs a rule to be promoted; otherwise delete it.
36. Record accepted debt in `spec.md` with a closure trigger.
