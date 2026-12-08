## Core claim

The Conceptual Model (CM)—a high-level, UI-independent, and implementation-independent specification of an application's user-facing objects, attributes, operations, and relationships—is the foundational "bone structure" of software design. Designing the conceptual model before wireframing UI presentation or architecting software implementation aligns the system directly with the user's task domain, bridges the gulf of execution, prevents technical leakage, and provides a binding contract across engineering, design, and documentation. If a concept is not explicitly in the conceptual model, it must not be exposed to users.

## Mechanism

* **Object-Operations Decomposition**:
  * *Content Objects*: Identify user-manipulable content entities (domain data entities, never UI widgets or presentation elements).
  * *Attributes & Allowable Values*: Assign state variables and allowable value sets (primitive types, enumerated sets, or references to other domain objects).
  * *Operation Binding*: Attach operations strictly to the objects upon which they act; define them strictly from the user's domain perspective (e.g., *browse today's events* rather than *display events*).
  * *Hidden Object Surfacing*: Identify implicit domain entities revealed when attribute values or operations reference unmodeled objects (e.g., an `Invited` attribute necessitating an explicit `Person` entity; a catalog search requiring an explicit `Catalog` object).
* **Object Relationship Modeling**:
  * *Specialization*: Group related objects into parent/subtype inheritance hierarchies, or collapse near-identical variants into a single type governed by an explicit `Type` attribute.
  * *Containment*: Establish container-contained relationships, explicitly designating whether containment is mutually exclusive or shared.
  * *Part-of*: Model structural composition distinct from mere administrative or organizational containment.
  * *Source/Result*: Specify input dependencies and generated output objects produced by operations.
  * *Operation/Sub-operation*: Decompose compound user operations into user-comprehensible sub-actions.
* **State, Composition, and Behavioral Architecture**:
  * *Mutable Multi-Containment Resolution*: Manage shared mutable objects across multiple containers via reference/linking rather than replication, guaranteeing global mutation propagation.
  * *Inheritance Override Semantics*: Establish unambiguous conceptual rules governing whether editing an inherited attribute updates parent/peer entities or instantiates an isolated local override.
  * *Save State Architecture*: Make an explicit systemic choice between "working on a copy" (explicit `Save`/`Cancel` commands) versus "working on the object itself" (automatic persistent updates paired with comprehensive `Undo`/`Revert` tracking).
  * *Cognitive Undo Chunking*: Aggregate fine-grained mechanical inputs into task-aligned perceptual units (e.g., undoing a coherent typed phrase or semantic action rather than individual keystrokes).
  * *Four-Stage Error Recovery Loop*: Construct an interactive error lifecycle: Detect discrepancy $\rightarrow$ Diagnose system state $\rightarrow$ Repair via state change or undo $\rightarrow$ Resume with explicit awareness of non-standard interaction history.
  * *Concept Obsolescence via Automation*: Deprecate manual user operations into background attributes or automated system settings once system capability renders manual invocation redundant (e.g., automated background spellcheck replacing manual invocation dialogs).
  * *Model-Bound Macros*: Formulate end-user scripting and macro automation languages strictly against conceptual model objects and operations, abstracting away concrete UI widgets and transient input event sequences.
  * *Round-Tripping Version Resilience*: Preserve and pass through unrecognized concepts authored in newer software versions without data stripping, corruption, or crashes.
* **Process and Artifact Structures**:
  * *Artifact Structure*: A complete conceptual model deliverable specifies: (1) Domain, Purpose, and High-Level Functionality; (2) Major Concepts and Vocabulary; (3) Objects/Operations Structure; (4) Conceptual Scenarios; and (5) Resolved and Open Issues Log.
  * *Representation Formats*: Formulate structure using semantic outlines, object/operation tables and spreadsheets, UML class diagrams, and Entity-Relationship/concept maps.
  * *Phase 0 Agile Modeling*: Architect the user-facing conceptual model during a dedicated "Phase 0," interleaving UI interaction cycles ahead of downstream engineering construction sprints.
  * *MVC Parallel Implementation*: Establishing an agreed conceptual model early decouples development, permitting backend engineers to construct internal data models and business logic concurrently without waiting for finalized UI layouts.

## Vocabulary

* **Conceptual Model (CM)**: A high-level, UI-independent, and implementation-independent specification of an application's functionality defining its domain, purpose, user-manipulable objects, attributes, operations, and relationships. It is the target model designers intend users to adopt.
* **User's Mental Model**: The internal, dynamic, partial, and occasionally flawed cognitive understanding a user develops regarding an application and its tasks through usage, observation, metaphor, and documentation.
* **Designers' Conceptual Model**: The explicit, ideal target specification authored by designers to serve as the user's mental model.
* **Objects/Operations Analysis**: A structural taxonomy specifying an application's user-facing content objects, attributes, valid values, bound operations, and inter-object relationships.
* **Task**: A goal-driven unit of meaningful human activity within a real-world domain, supported wholly or partially by an application.
* **Plan**: The mental or explicit sequence of operations and actions formulated by a user to fulfill a task goal using available system tools.
* **External-Task/Internal-Tasks (ETIT) Mapping**: The mental translation a user executes between real-world domain task goals and internal system-level operations.
* **Conceptual Scenario**: A narrative description of task execution expressed strictly in terms of conceptual objects, attributes, and operations, intentionally omitting UI widgets, presentation layouts, and physical controls.
* **Progressive Disclosure**: A design approach structured as two or more nested conceptual models where each simpler model represents a strict, exact subset of the richer model, revealing complexity incrementally as tasks advance.
* **Surrounding Model**: The external computational or physical environment (e.g., OS file system, platform access control, time zones) whose native concepts are borrowed or inherited by an application.
* **Platform Application**: An application whose own conceptual model (e.g., spreadsheet grids, cells, formulas) is appropriated by users as a meta-tool to represent and execute tasks in an external domain (e.g., accounting, project scheduling).
* **Construction Set**: A conceptual model providing primitive base elements and composition operations characterized by recursive/injective composition, enabling composite objects to be manipulated identically to base primitives.
* **Object-Based UI (Direct Manipulation)**: An interface paradigm exposing domain objects, attributes, and operations directly for unconstrained, arbitrary sequencing; optimized for frequent, expert usage.
* **Task-Based UI**: A procedural, step-by-step interface paradigm (e.g., wizards) guiding users sequentially toward predetermined goals without requiring them to master underlying object structures; optimized for infrequent or walk-up-and-use contexts.

## Design moves

* **Design Sequence**: Anchor the conceptual model prior to drawing wireframes, designing screens, or writing code. Establish the structural bone structure before fleshing out visual presentation or software implementation.
* **Exclusion Rule / Implementation Exclusion**: If a concept is not explicitly defined in the conceptual model, it must never appear in the UI, documentation, or system messaging. Bar internal technical constructs (e.g., database tables, network buffers, local vs. database templates) from user exposure.
* **Modality and Presentation Independence**: Ban presentation-dependent and UI-specific terminology from the conceptual model. Use semantic domain concepts (e.g., *focus*, *filter*) rather than visual or physical terms (e.g., *view*, *dialog*, *button*) to preserve cross-modal viability across graphical, voice, and automated interfaces.
* **Parsimony ("Less is More")**: Minimize conceptual primitives to the smallest set necessary to fulfill target tasks. Every additional concept increases systemic cognitive complexity geometrically.
* **Task-Domain Primacy**: Align application objects and operations directly with the domain concepts of the target user rather than underlying computational mechanisms, minimizing the gulf of execution.
* **Operational Completeness and Attachment**: Bind every user-accessible operation to a specific conceptual object. Model all task-relevant interactions, including passive perception operations such as inspecting state or status.
* **Lexical and Terminology Consistency**: Adhere strictly to the rule: "Same name, same thing; different name, different thing." Canonical terms for objects, attributes, and operations must remain identical across interfaces, system messages, documentation, and cross-functional communications.
* **Strict Subset Rule**: In progressive disclosure architectures, simpler tiers must function as exact, strict subsets of advanced tiers without altering the semantics, syntax, or behavior of shared operations.
* **Single Driver Rule**: Conceptual model drafting must be led by a single author (product architect or lead designer) to avoid design-by-committee paralysis and conceptual dilution.
* **Team Ratification Rule**: The conceptual model functions as a binding cross-functional contract; team members cannot introduce concepts into code, UI, or documentation without team consensus.
* **Early Testing Rule**: Validate the conceptual model directly with domain experts and target users using lightweight conceptual scenarios and paper prototypes prior to UI design or software development.
* **Domain Mismatch Workaround Margins**: Incorporate open-ended, unstructured attributes (e.g., freeform notes fields, margin text) to accommodate real-world anomalies that violate standard schema validations.
* **Special Handling Lanes**: Partition operational workflows into two explicit, parallel paths: an automated, rigid standard protocol lane and an explicit, documented exception-handling lane.

## Failure modes

* **"Functionality First, UI Later"**: Writing code modules and backend logic prior to establishing the conceptual model, resulting in interfaces with exposed technical abstractions, high error rates, and poor task usability.
* **"Wireframe First"**: Beginning design by sketching screens and interface widgets, fixating prematurely on visual presentation while obscuring missing, conflicting, or incoherent domain semantics.
* **Implementation Concept Leakage**: Forcing users to reason about internal technical machinery, storage schemas, or communication protocols rather than familiar domain concepts.
* **UI/Object Conflation**: Treating user interface mechanisms (dialog boxes, screens, pages, menus, forms) as conceptual domain entities rather than dynamic views onto underlying user data.
* **Gulf of Execution Breakdown**: Exposing low-level computational operations instead of task-level actions, obligating users to synthesize complex, fragile manual plans to execute fundamental tasks.
* **Synonymous Term Mismatch**: Assigning multiple labels to a single concept across UI surfaces, error dialogues, and documentation (e.g., interchanging "Member ID" and "Username", or "Call" and "Incident").
* **Polysemous / Overloaded Terminology**: Using a single label to represent distinct domain concepts or different levels within an information hierarchy (e.g., naming a sub-section identically to its top-level screen).
* **Metaphor Discrepancy Failure**: Violating user expectations when digital implementations fail to mirror critical physical constraints or affordances of their real-world metaphors (e.g., digital folders lacking size, capacity, or spatial properties).
* **Incompatible Hybrid Models**: Conflating conflicting conceptual paradigms within a single system (e.g., mixing a flat topic taxonomy with a hierarchical message thread model) instead of choosing one coherent architecture.
* **Unresolved Entity Ambiguity**: Omitting container, reference, or dependency entities required by object attributes, leaving operations and relational boundaries undefined.
* **Design-As-You-Go Interface Fragmentation**: Developing features incrementally ticket-by-ticket in Agile/XP without an overarching conceptual model, generating fragmented, inconsistent, backend-driven user experiences.
* **Dead Conceptual Model Drift**: Abandoning the conceptual model after initial design phases, resulting in untracked conceptual drift, obsolete documentation, and architectural incoherence in subsequent product releases.
* **Rigid Schema Trapping**: Imposing strict field validations devoid of workaround mechanisms, completely stalling user workflows when edge cases occur (e.g., rejecting a maritime delivery order because a barge lacks a postal street address).

## Quotes

* "If a concept is not in the conceptual model, it must not be exposed to users." (Section 4.3.1, p. 40)
* "Get the bone structure right first, then flesh it out." (Section 1.3, p. 5)
* "Same name, same thing; different name, different thing" (p. 78, 114)
* "A conceptual model is an explanation, usually highly simplified, of how something works. It doesn’t have to be complete or even accurate as long as it is useful." (p. 128; quoting Don Norman)
