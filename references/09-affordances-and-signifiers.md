## Core claim
Human error is a design defect: operational breakdowns occur when machine requirements conflict with human cognitive architecture. Robust interfaces bridge the twin gulfs of execution and evaluation by projecting an explicit system image through perceptible signifiers, natural mappings, continuous feedback, and physical/logical constraints. Usability is achieved not by demanding user precision, but by shifting operational knowledge into the interface, constraining error trajectories, and making all actions forgiving and reversible.

## Mechanism
1. **The Seven Stages of Action Cycle**: Human interaction executes as a continuous closed loop across seven stages: (1) Goal formation, (2) Plan, (3) Specify, (4) Perform, (5) Perceive world state, (6) Interpret perception, and (7) Compare outcome with goal. Interaction degrades whenever a system fails to supply feedforward for execution (stages 2–4) or feedback for evaluation (stages 5–7).
2. **The Gulfs of Execution and Evaluation**: Users encounter two fundamental cognitive chasms:
   - *Gulf of Execution*: The gap between user intention and permissible physical actions (bridged by signifiers, constraints, natural mappings, and affordances).
   - *Gulf of Evaluation*: The gap between physical system state and mental interpretation (bridged by prompt feedback and a coherent conceptual model).
3. **The System Image Triad**: Designers operate on an internal *Design Model*; users construct an internal *User Mental Model*. Because designers never interact directly with users, all communication is mediated strictly through the *System Image* (physical structure, UI controls, documentation, screen reactivity). Inconsistencies or omissions in the system image force users to invent incorrect conceptual models.
4. **Three Levels of Cognitive/Affective Processing**:
   - *Visceral*: Subconscious, biologically hardwired pattern matching responding immediately to aesthetic form, contrast, and sensory stimuli; dictates immediate attraction or repulsion.
   - *Behavioral*: Subconscious, learned motor skills triggered by routine actions; governed by expectations of immediate control and operational fluency.
   - *Reflective*: Conscious, slow reasoning, causal attribution, and post-hoc rationalization; forms long-term memory, assigns blame or praise, and determines user trust.
5. **Knowledge Distribution Tradeoff (World vs. Head)**:
   - *Knowledge in the World*: Information resides directly in visible signifiers, spatial layouts, and constraints. Zero training required; self-reminding; high initial usability; bounded by visual search speed and visual clutter.
   - *Knowledge in the Head*: Information is internalized into human working memory and long-term memory. Enables high-speed expert automation; fragile, highly vulnerable to interruptions, decays over time, and demands substantial upfront training.
6. **Natural Mapping and Spatial Isomorphism**: Intuitive control-action mappings exploit direct spatial, physical, or cultural correspondence:
   - *Tier 1 (Best)*: Controls mounted directly on the item to be manipulated.
   - *Tier 2*: Controls placed immediately adjacent to the item.
   - *Tier 3*: Controls arranged in exact 2D/3D spatial correspondence with the layout of items.
   - Non-isomorphic layouts (e.g., mapping a 2D stove layout onto a 1D linear control bank) force arbitrary mental translations, introducing persistent slip vulnerability.
7. **Four Constraint Classes**: Interfaces restrict invalid action branches via:
   - *Physical constraints*: Geometric, physical, or boundary-based limitations that make incorrect inputs physically impossible.
   - *Cultural constraints*: Established social conventions, schemas, and cultural scripts that dictate acceptable behavior.
   - *Semantic constraints*: Rely on the contextual meaning of the situation and real-world cause-and-effect to guide valid interactions.
   - *Logical constraints*: Deductive relationships where spatial layouts or process-of-elimination determine the single valid next move.
8. **Error Taxonomy (Slips vs. Mistakes)**:
   - *Slips* (Subconscious Execution Failures; intention is correct, execution is flawed):
     - *Capture Slip*: A frequently executed routine usurps an intended, less-practiced routine when initial action steps coincide.
     - *Description-Similarity Slip*: Correct action performed on an incorrect target because target signifiers closely resemble the intended target.
     - *Memory-Lapse Slip*: Intervening events or working-memory overload cause an actor to omit an action step or forget post-action evaluation.
     - *Mode-Error Slip*: An action appropriate for one operational state is executed while the system is silently residing in a different mode.
   - *Mistakes* (Conscious Deliberation Failures; goal or plan is flawed):
     - *Rule-Based Mistake*: Incorrect diagnosis of the system state, selecting an inappropriate operational rule, or following a flawed procedure.
     - *Knowledge-Based Mistake*: Reasoning from incomplete, inaccurate, or oversimplified conceptual models during novel operational states.
     - *Memory-Lapse Mistake*: High-level goals, plans, or evaluation criteria forgotten mid-task due to distraction.
9. **Resilience Engineering and the Swiss Cheese Model**: Catastrophes rarely stem from an isolated root cause; they manifest when multiple latent design deficiencies align to breach defensive barriers. System safety demands defense-in-depth: assume human error will occur, isolate failure domains, implement sensibility checks, and build continuous operational forgiveness.

## Vocabulary

| Term | One-Line Definition |
| :--- | :--- |
| **Affordance** | The relationship between the properties of an object and the capabilities of an interacting agent that determines possible interactions. |
| **Anti-affordance** | A physical or digital relationship that explicitly blocks or prevents a specific interaction. |
| **Signifier** | Any perceivable indicator, mark, or sound that communicates where, what, and how an action should take place. |
| **Perceived Affordance** | An apparent actionable property perceived by a user, whether the underlying operational affordance truly exists or not. |
| **Mapping** | The relationship between the controls, their physical/digital actions, and the resulting effects in the system or world. |
| **Natural Mapping** | A mapping layout that exploits physical, spatial, or cultural correspondences to make control-outcome relationships immediately intuitive. |
| **Feedback** | Explicit, immediate, and informative sensory transmission of the results of an action and the updated system state. |
| **Feedforward** | Explicit sensory information provided prior to an action that reveals available alternatives, operational mechanics, and execution pathways. |
| **Conceptual Model** | A simplified, highly functional explanation of how a system operates, enabling users to predict effects and recover from failures. |
| **Mental Model** | The internal, personal conceptual model held in a user's mind regarding the structure and mechanics of an external system. |
| **System Image** | The total perceptible physical and digital presentation of an artifact (UI, documentation, reactivity) through which a user derives their mental model. |
| **Gulf of Execution** | The cognitive distance an actor must span to determine how to translate an internal goal into physical interface actions. |
| **Gulf of Evaluation** | The cognitive distance an actor must span to interpret the system's output and determine whether their goal was satisfied. |
| **Forcing Function** | A strong physical or logical constraint configured such that an action cannot proceed until a prerequisite condition is met. |
| **Interlock** | A forcing function that strictly enforces operational sequencing or halts execution the moment safety conditions are breached. |
| **Lock-in** | A forcing function that keeps an operation active, preventing premature termination until critical prerequisites (such as saving work) are fulfilled. |
| **Lockout** | A forcing function that physically or digitally prevents access to a dangerous operational state or hazardous sequence. |
| **Physical Constraint** | A material or structural boundary that restricts permissible operations without requiring prior knowledge or training. |
| **Cultural Constraint** | A boundary on permissible behavior defined by shared social conventions, learned schemas, and cultural scripts. |
| **Semantic Constraint** | A boundary on permissible behavior determined by real-world meaning and situational context. |
| **Logical Constraint** | A boundary on permissible action derived through logical deduction, spatial correspondence, or process of elimination. |
| **Slip** | An error resulting from automatic, subconscious execution failure where the formulated plan or goal was correct. |
| **Mistake** | An error resulting from conscious cognitive deliberation where the formulated goal, plan, or evaluation criteria was incorrect. |
| **Capture Slip** | A slip where a frequently or recently practiced behavior hijacks a less familiar action sequence sharing identical initial steps. |
| **Description-Similarity Slip** | A slip occurring when an intended action is performed on the wrong target because the target's perceptual properties match the actor's mental description. |
| **Mode Error** | A slip occurring when a control produces an unexpected action because the system resides in an unperceived operational state. |
| **Poka-yoke** | Industrial mistake-proofing mechanisms designed to prevent operational errors physically or halt processes the moment an error occurs. |
| **Root Cause Analysis** | An iterative diagnostic process ("Five Whys") tracing failure symptoms down to fundamental systemic and architectural design faults. |

## Design moves
- **Provide visible signifiers for all interactive targets**: Eliminate mystery-meat navigation, hidden gestures, and invisible affordances; ensure every clickable, draggable, or tappable element possesses unambiguous perceptual demarcations.
- **Implement isomorphic natural mappings**: Replicate the physical, spatial, and conceptual geometry of target systems directly within control clusters (e.g., arrange multi-display controls in identical 2D screen positions; ensure vertical travel strictly maps to magnitude/volume increase).
- **Enforce sub-100-millisecond feedback**: Acknowledge every discrete user input (button clicks, form submits, toggle switches) with immediate auditory, tactile, or visual confirmation (< 100 ms) to prevent frantic repeat activations.
- **Surface informative system state continuously**: Present state indicators in human-centered conceptual terms rather than raw database or machine states; explicitly confirm what changed, why, and what actions remain available.
- **Deploy forcing functions for critical sequences**:
  - *Interlocks*: Disable dependent controls until mandatory prerequisites are fulfilled (e.g., disable primary submit actions until form inputs satisfy validation rules).
  - *Lock-ins*: Guard against accidental context destruction (e.g., prompt to save unsaved documents before tab teardown or navigation transition).
  - *Lockouts*: Block accidental activation of catastrophic operations (e.g., require two-stage confirmation, separate physical paths, or explicit keyword entry to execute data drops).
- **Differentiate adjacent and conflicting controls**: Prevent description-similarity slips by maximizing perceptual contrast (varying shape, size, color, iconography, and spatial grouping) between affirmative and destructive controls (e.g., physically isolate `Delete` from `Save`).
- **Eliminate or loudly signify operational modes**: Minimize modes wherever possible; when multiple modes are unavoidable, render prominent, persistent, and unmissable environmental indicators (e.g., persistent color themes, distinct cursors, large status badges).
- **Implement universal, multi-level Undo**: Replace blocking modal confirmation dialogues with instantaneous non-destructive execution paired with reversible states (e.g., trash bins, version history, non-blocking toast undos).
- **Embed automated sensibility checks**: Intercept parameter entries that diverge by orders of magnitude from standard statistical distributions or domain ranges (e.g., flag a $1,000,000 transfer on an account with a $1,000 typical baseline) prior to commit.
- **Design for task interruptions**: Persist in-progress state, subgoals, draft inputs, and cursor locations automatically across tab closes, network drops, and modal disruptions.
- **Diverge before converging (Double-Diamond execution)**: Apply root cause analysis to user problem statements; question the initial prompt to uncover the underlying human goal before engineering interface widgets.

## Failure modes
- **Discoverability Starvation**: Removing visible signifiers (e.g., borderless flat design, hidden pull gestures) causes users to miss system features entirely, leaving users stranded at the Gulf of Execution.
- **Conceptual Model Divergence & Superstitious Behavior**: When the system image projects false causal abstractions (e.g., independent freezer/refrigerator dials tied to a single shared cooling compressor), users develop superstitious mental models and erratic troubleshooting behavior.
- **Confirmation Dialogue Habituation**: Firing repetitive confirmation modals for trivial or expected actions breeds automated muscle memory; users reflexively click "OK" without reading, completely neutralizing the safeguard during actual catastrophic slips.
- **Silent Mode Confusion**: Systems that switch behavioral states without assertive, continuous visual signaling provoke devastating slips (e.g., flight crew entering descent rate instead of descent angle into autopilot avionics).
- **Proximity/Similarity Slips**: Placing identically styled buttons adjacent to each other in high-throughput workflows guarantees that distracted or fatigued operators will execute destructive actions on the wrong target.
- **Alarm Cacophony & Sensory Desensitization**: Firing non-prioritized, high-decibel auditory alarms for routine events induces sensory overload; operators respond by silencing, overriding, or physically disabling warning circuits, guaranteeing disaster when critical failures trigger.
- **Learned Helplessness and Self-Blame**: Obscure error strings ("Error 0x80004005"), missing feedback, and non-intuitive mappings cause users to blame their own perceived technical inadequacy, generating cognitive paralysis, anxiety, and ultimate product abandonment.

## Quotes
- "Affordances determine what actions are possible. Signifiers communicate where the action should take place. We need both."  
  — Chapter 1, p. 14 ([09-doet-ocr.txt#L1234-L1236](sources/text/09-doet-ocr.txt#L1234-L1236))
- "Feedback must be immediate: even a delay of a tenth of a second can be disconcerting."  
  — Chapter 1, p. 23 ([09-doet-ocr.txt#L1675-L1676](sources/text/09-doet-ocr.txt#L1675-L1676))
- "The designer expects the user’s model to be identical to the design model, but because designers cannot communicate directly with users, the entire burden of communication is on the system image."  
  — Chapter 1, p. 31 ([09-doet-ocr.txt#L2071-L2073](sources/text/09-doet-ocr.txt#L2071-L2073))
- "What we call “human error” is often simply a human action that is inappropriate for the needs of technology. As a result, it flags a deficit in our technology. It should not be thought of as error. We should eliminate the concept of error: instead, we should realize that people can use assistance in translating their goals and plans into the appropriate form for technology."  
  — Chapter 5, p. 215 ([09-doet-ocr.txt#L10765-L10770](sources/text/09-doet-ocr.txt#L10765-L10770))
