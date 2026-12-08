# Application posture

Posture is an application's stance toward the user's attention. It is decided before layout and it caps the chrome budget. The four postures below are from Alan Cooper's *About Face*; the ordering is deliberate — posture is a promise about who owns the screen.

| Posture | Whose screen is it | Chrome budget | Typical form |
|---|---|---|---|
| **Sovereign** | The user's | High: persistent toolbars, panels, palettes, multiple documents | Editor, IDE, DAW, CAD, spreadsheet |
| **Transient** | Shared; the task passes through | Almost none: no menu bar, no status bar, one action area | Installer, checkout, kiosk, converter |
| **Auxiliary** | The user's, on behalf of another sovereign app | Low: small, non-modal, attachable | Inspector, clipboard manager, colour picker |
| **Daemonic** | Nobody's; it runs unseen | None: no window at all | Sync agent, indexer, updater |

## Rules

1. **Pick exactly one posture per surface.** A surface that is sovereign in one flow and transient in another has two designs, not one compromise.
2. **Posture is derived from sovereignty, not from importance.** A critical one-shot task is still transient; importance buys clarity, not chrome.
3. **Chrome budget scales with return frequency.** Persistent regions are paid for by verbs the user runs many times per session. A verb run once per week lives in a menu or a command entry.
4. **Transient surfaces may interrupt; sovereign surfaces may not.** Asking permission mid-document is a posture error, not a modal error.
5. **Auxiliary surfaces never take focus by default** and never own a document.
6. **Daemonic surfaces surface only on failure**, and their failure report is actionable in one step.
7. **Posture changes are migrations.** Moving a surface from transient to sovereign adds state (documents, recents, addresses). Moving the other way deletes state users may rely on; migrate before you redesign.

## Failure modes

- **Posture inflation** — a transient flow grows a toolbar, recents, settings; it now reads as sovereign and users expect to return to it.
- **Posture collapse** — a sovereign app loses its persistent tools to look calm; every frequent verb becomes a hunt.
- **Modal leakage** — a sovereign surface interrupts for reversible actions, so the user learns to dismiss without reading.
- **Chrome without verbs** — status bars, breadcrumbs and rails that no verb justifies. Audit each region against the matrix; delete orphans.

## Chrome budget worksheet

Fill before layout. Values are counts, not adjectives.

| Item | Count |
|---|---|
| Verbs run > 10×/session | |
| Verbs run < 1×/session | |
| Persistent regions needed (one per 3 high-frequency verbs, max 4) | |
| Reversible actions that may interrupt (target: 0 for sovereign) | |
| Irreversible actions that must interrupt | |

If persistent regions exceed 4, the surface is trying to be two surfaces; split it.
