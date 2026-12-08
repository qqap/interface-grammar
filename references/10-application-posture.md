## Core claim

An interface’s visual and behavioral presentation ("posture") must be dictated by the duration and nature of attention users devote to it within their physical and operational context, treating visual styling as a behavioral architecture rather than aesthetic branding. Because users rapidly leave novice status to plateau permanently as "perpetual intermediates," interfaces must avoid the extremes of patronizing novice training wheels and opaque expert-only idioms. Mismatching posture—such as deploying sensory-fatiguing styling on high-frequency sovereign tools or burying single-function transient utilities inside multi-window hierarchies—shatters user flow, inflates cognitive friction, and degrades operational safety.

## Mechanism

1. **Attention-to-Density Proportionality:** The continuous duration of user engagement dictates acceptable pixel density and visual saturation. Sovereign tools that monopolize user focus for uninterrupted hours require conservative, low-contrast palettes, compact controls, and high information density to prevent ocular fatigue. Conversely, transient tools invoked for seconds require high-contrast visual signposts, large controls, and generous white space to enable instantaneous orientation.
2. **The Perpetual Intermediate Attractor:** User proficiency curves follow an unstable distribution over time. Beginners rapidly either learn the basics or abandon the product, while experts represent a narrow, transient fringe; the overwhelming majority of users remain perpetually in the intermediate band. Designing primarily for beginners introduces workflow overhead that penalizes daily users, whereas designing strictly for experts alienates everyone else.
3. **Spatial Monopolization vs. Non-Intrusion:** Sovereign applications establish a defensible claim over 100% of the display to sustain cognitive flow and coordinate adjacent functional panes. Transient tools merely borrow screen space from the underlying sovereign task; they must minimize their footprint, provide clear dragging affordances, and never permanently occlude the primary work context.
4. **Single-View Atomic Scope:** Transient interactions represent discrete functional tasks. Introducing child dialogs, sub-windows, or multi-step navigation hierarchies into a transient interface violates its temporary nature, multiplying nonproductive window-management overhead.
5. **Daemonic Modelessness:** Autonomous background processes must remain invisible during routine execution. Persistent tray or menu bar icons are justified only when communicating continuous, dynamic, modeless state changes (e.g., volume level, synchronization activity); static daemon indicators create inert visual noise that trains users to ignore alerts.
6. **Input-Modality and Ergonomic Bounding:** Desktop postures rely on seated stability and high-precision mouse/keyboard inputs, permitting minute click targets and dense hotkeys. Mobile, kiosk, and 10-foot television platforms operate under physical vibration, gross motor touch/D-pad inputs, ambient lighting, and severe cognitive distraction, forcing interfaces into large-target, low-density, glanceable transient postures regardless of underlying database complexity.
7. **Workspace Continuity vs. Paged Navigation:** Rich web applications supporting sovereign workflows require unified, persistent workspace models (asynchronous updates, in-place manipulation, stable window panes). Page-based query/response navigation models operate like elevators—effective for transporting users between discrete documents, but disastrous when forced to host complex, stateful work.

## Vocabulary

| Term | Definition |
| :--- | :--- |
| **Platform** | The foundational combination of hardware, OS, display dimensions, network capabilities, and input modalities enabling product execution. |
| **Posture** | A product's behavioral stance: how it presents itself and claims user attention based on operational context. |
| **Sovereign Posture** | Applications that monopolize user attention for long, continuous sessions as primary workflow environments (e.g., IDEs, spreadsheets). |
| **Transient Posture** | Single-function applications or utilities summoned temporarily to execute a discrete task and quickly dismissed (e.g., calculators, dialogs). |
| **Daemonic Posture** | Background processes running autonomously without ongoing interaction, surfacing an interface only during setup, configuration, or critical failure. |
| **Perpetual Intermediate** | The stable demographic majority of users who have passed initial onboarding but will never master or retain obscure expert edge features. |
| **Satellite Posture** | Dedicated devices or lightweight client applications optimized for viewing, consuming, or syncing data authored on a separate workstation. |
| **Standalone Posture** | Mobile convergence applications delivering rich functionality within a full-screen layout while retaining large targets and self-explanatory simplicity. |
| **10-Foot Interface** | Television and console interfaces operated from a couch via directional remotes, demanding high-contrast focus states and grid layouts. |
| **Kiosk Posture** | Public, walk-up systems optimized for first-time use, standing ergonomics, immediate task completion, and quick departures. |
| **Modeless Visual Feedback** | Continuous, non-interruptive visual status embedded directly into existing peripheral surfaces without modal dialogs. |
| **Click Fatigue** | Cognitive exhaustion and frustration caused by forcing users through unnecessary pagination, redundant clicks, and screen redraws. |

## Design moves

### Sovereign Applications
- **Maximize workspace by default:** Default the application window and internal document child views to full-screen or maximized states; avoid multi-window window-management clutter.
- **Mute palette and visual styling:** Restrict colors to neutral, conservative tones. Confine saturated accents to small status dots, cursor cues, or urgent notifications to eliminate long-term visual fatigue.
- **Compress control footprints:** Scale down toolbars, palettes, splitters, and scrollbars to pack controls tightly, allocating maximum pixel real estate to user content.
- **Exploit peripheral real estate for modeless status:** Embed auxiliary system state, hints, and data statuses into title bars, window footers, status bars, and the margins of scroll regions.
- **Provide multimodal input redundancies:** Support primary workflows concurrently through direct manipulation, visible menus, keyboard mnemonics, and keyboard accelerators.
- **Segregate dislocating controls:** Place high-frequency operational controls across top ribbons, but isolate view-altering or destructive controls along bottom/edge margins to prevent accidental triggering by novices.
- **Design for intermediate mastery:** Eliminate multi-step onboarding wizards and training wheels from core paths; provide modeless tooltips and inline accelerators that allow perpetual intermediates to maintain rapid flow.

### Transient Applications
- **Enforce a single-window, single-view constraint:** Keep all necessary controls and readouts visible on one surface; never spawn secondary dialog boxes or nested modal sheets.
- **Write descriptive verb-object button legends:** Use explicit text for action triggers (e.g., "Set up user preferences" rather than "Setup"); ban ambiguous icons and abbreviations.
- **Incorporate dragging affordances:** Provide a prominent title bar or perimeter drag region so users can shift the transient tool off underlying sovereign data.
- **Remember geometry and logical configuration:** Automatically restore the application's previous screen coordinates, window size, and user settings on relaunch.
- **Enlarge touch and click targets:** Design oversized buttons and simple controls that demand minimal fine motor control.

### Daemonic Applications
- **Maintain total background invisibility:** Suppress visual presence unless active user configuration or critical error remediation is required.
- **Gate persistent tray icons by dynamic state:** Expose system tray or menu bar icons only if they deliver modeless, changing status updates (e.g., active sync progress or mute indicators); hide static launchers in overflow menus.
- **Provide direct, inline troubleshooting paths:** Wire error alerts directly to the specific remediation panel so clicking a failure icon launches an instant resolution workflow.

### Mobile, Web, and Specialized Platforms
- **Construct sovereign web tools as cohesive desktop environments:** Eliminate full-page reloads and paginated submit buttons; use persistent functional panes, local state caching, and in-place direct editing.
- **Ground kiosk flows in process progress:** Structure walk-up transactional kiosk screens around linear progress through a task ("Step 2 of 4") rather than global architecture, providing an omnipresent, conspicuous cancel/restart button.
- **Broadcast focus state in 10-foot interfaces:** Render the currently selected item on TV interfaces with unmistakable visual focus indicators (high-contrast outlines, scaling, or glow) to anchor 5-way D-pad navigation.
- **Isolate automotive controls into glanceable transient zones:** Reserve center dashboard space for persistent navigation maps, but render audio, HVAC, and comfort controls as large, glanceable touch targets that require zero visual searching.

## Failure modes

- **Sovereign Sensory Exhaustion:** Applying bright, consumer-grade saturated palettes, large bubbly controls, or animated decorations to daily productivity tools causes severe eye strain and user irritation after hours of continuous use.
- **The Wizard Trap ("Welding on Training Wheels"):** Locking multi-step workflows behind sequential beginner wizards forces perpetual intermediates to crawl through repetitive prompts, degrading productivity and encouraging users to seek alternative software.
- **Transient Creep and Dialog Nesting:** Adding sub-dialogs, auxiliary setting popups, or tabbed secondary screens to a transient utility introduces disorienting window-management overhead that halts the primary sovereign workflow.
- **Occlusion Blindness:** Launching non-movable transient utilities or centered modal popups directly over the sovereign document obscures the exact data or reference points required to complete the auxiliary task.
- **The Elevator Antipattern (Paged Web Applications):** Structuring complex enterprise workflows as chains of paginated HTML forms with full-page refreshes causes severe click fatigue and fractures user focus.
- **Daemon Clutter Pollution:** Flooding system trays and status bars with static, uninformative service icons generates visual white noise, ensuring users overlook critical system failure states.
- **Desktop Contamination of Public Kiosks:** Importing small fonts, dense dropdowns, scrollable lists, or nested menus onto public touchscreens leads to input errors, user frustration, and long physical queues under distracting environmental conditions.
- **The Lost D-Pad Focus:** Diminishing or obscuring the active focus state on 10-foot TV interfaces leaves users blind as to which UI control will fire when pressing the remote's action button.
- **Automotive Attention Hijacking:** Designing deep touch menus, multi-pane sliders, or dense informational layouts on automotive dashboards diverts the driver's gaze from the road, introducing fatal safety hazards.

## Quotes

- On the behavioral nature of design posture:
> "From the perspective of posture, look and feel is not solely a brand or an aesthetic choice; it is a behavioral choice. Your application’s posture is part of its behavioral foundation, and whatever aesthetic choices you make should be in harmony with this posture."
— Alan Cooper et al., *About Face 4*, Ch. 9, p. 206, [10-posture-chapter.txt#L75-L78](file:///Users/homemac/ui-skill/sources/text/10-posture-chapter.txt#L75-L78)

- On the architectural limits of transient posture:
> "If you find yourself adding a dialog box or second view to a transient application, that’s a key sign that your design needs a review."
— Alan Cooper et al., *About Face 4*, Ch. 9, p. 215, [10-posture-chapter.txt#L357-L359](file:///Users/homemac/ui-skill/sources/text/10-posture-chapter.txt#L357-L359)

- On treating rich web applications as workspaces rather than web pages:
> "Websites are effective places to get information you need, just as elevators are effective places to get to a particular floor in a building. But you don’t try to do actual work in elevators. Similarly, users are not served by being forced to attempt to do real, interaction-rich transactional work using page-based websites accessed through a browser."
— Alan Cooper et al., *About Face 4*, Ch. 9, p. 224, [10-posture-chapter.txt#L715-L719](file:///Users/homemac/ui-skill/sources/text/10-posture-chapter.txt#L715-L719)

- On the perpetual intermediate user demographic:
> "Most users, for most of the time they are using a product, are neither beginners nor experts; instead, they are intermediates."
— Alan Cooper et al., *About Face 4*, Ch. 10, p. 238, [10-posture-chapter.txt#L1115-L1116](file:///Users/homemac/ui-skill/sources/text/10-posture-chapter.txt#L1115-L1116)

## Working table — pick one, then cap chrome

| Posture | Whose screen is it | Chrome budget | Typical form |
|---|---|---|---|
| **Sovereign** | The user's | High: persistent toolbars, panels, palettes, multiple documents | Editor, IDE, DAW, CAD, spreadsheet |
| **Transient** | Shared; the task passes through | Almost none: no menu bar, no status bar, one action area | Installer, checkout, kiosk, converter |
| **Auxiliary** | The user's, on behalf of another sovereign app | Low: small, non-modal, attachable | Inspector, clipboard manager, colour picker |
| **Daemonic** | Nobody's; it runs unseen | None: no window at all | Sync agent, indexer, updater |

Rules:

1. Pick exactly one posture per surface. A surface that is sovereign in one flow and transient in another is two designs.
2. Posture derives from the attention span the task can claim, not from its importance. A critical one-shot task is still transient.
3. Chrome budget scales with return frequency. A verb run once a week does not get persistent chrome.
4. Transient surfaces may interrupt; sovereign surfaces may not.
5. Auxiliary surfaces never take focus by default and never own a document.
6. Daemonic surfaces surface only on failure, and the report is actionable in one step.
7. Posture changes are migrations: adding or removing state users rely on.

## Chrome budget worksheet

Fill before layout. Values are counts, not adjectives.

| Item | Count |
|---|---|
| Verbs run > 10x/session | |
| Verbs run < 1x/session | |
| Persistent regions needed (one per 3 high-frequency verbs, max 4) | |
| Reversible actions that may interrupt (target: 0 for sovereign) | |
| Irreversible actions that must interrupt | |

If persistent regions exceed 4, the surface is trying to be two surfaces; split it.
