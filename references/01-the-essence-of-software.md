## Core claim
Software usability and architectural resilience stem not from user interface chrome or code structures, but from conceptual design: decomposing an application into freestanding, modular concepts where each serves exactly one user-facing purpose. A concept unifies a user's mental model with an autonomous, dynamic unit of functionality defined strictly by relational state and actions, entirely free of intrinsic dependencies on other concepts. Assembling an application by synchronizing these independent, polymorphic concepts eliminates operational friction, prevents feature entanglement, and produces software that feels intuitive because its functional behaviors cleanly fit human intent.

## Mechanism
1. **Dual Nature of Concepts**: A concept is simultaneously a mental construct essential for user comprehension and an autonomous unit of functionality. It consists of three parts: a name, a single purpose, and an operational principle.
2. **Operational Principle as Behavioral Essence**: Rather than an exhaustive specification of every edge case or failure mode (like a use case), a concept is characterized by an operational principle (OP)—an archetypal scenario demonstrating how a sequence of actions fulfills the concept’s purpose and delivers standalone value.
3. **Conceptual Independence**: Concepts contain zero intrinsic dependencies on other concepts. External entities are referenced strictly through generic type parameters (polymorphism), ensuring any concept can be understood, developed, tested, and reused without importing another.
4. **Parnas’s Subset Invariant**: If component $A$ has an intrinsic dependency on component $B$, there must be no valid configuration in the program family where $A$ exists without $B$. Extrinsic dependencies occur only within an assembled application context, never within the concepts themselves.
5. **The Modularity Triad**:
   - *Specificity*: A concept fulfills exactly one purpose delivering end-to-end user value, never multiplexing distinct concerns.
   - *Completeness*: The concept encapsulates all actions and state necessary to fulfill that purpose minimally.
   - *Independence*: The concept operates self-sufficiently without runtime reliance on companion concepts.
6. **State as Runtime Memory**: Concept state is the minimal memory required to validate and execute future actions. Modeled relationally as sets and relations (mappings), state avoids unnecessary ontological modeling, presentation-specific attributes, or sequential constraints unless fundamental to behavior.
7. **Permutation Invariance for Genericity**: If permuting the identities of objects across an execution trace leaves the execution valid, the concept treats that type generically. Such types must be factored into type parameters (e.g., `Comment[Target]`, `Label[Item]`) rather than concrete types.
8. **Composition via Synchronization**: Applications are composed by declaring synchronizations (`sync`) across concept actions. When an action occurs in one concept, synchronizations trigger corresponding actions in others; concept actions omitted from synchronizations are disabled within that application.
9. **Compositional Synergy**: Decomposing monolithic capabilities into independent concepts and recomposing them produces emergent benefits where the composite exceeds the sum of its parts (e.g., pairing URL shortening with a resource-expiration concept permits a compact, memorable namespace without collisions).
10. **Three Design Levels**: Software exists across Physical (physiology, motor response, timing), Linguistic (labels, iconography, cultural metaphors), and Conceptual (state, actions, semantics) levels. Flaws at the conceptual level cannot be repaired by linguistic or physical adjustments.
11. **Misfit Elimination**: Design is the creation of a form that fits its context within an ensemble. Because positive requirements are infinite and unspecifiable, design proceeds by identifying, testing for, and eliminating concrete "misfits" (friction points, destructive errors, operational barriers) through experience and established patterns.

## Vocabulary

| Term | Definition |
| :--- | :--- |
| **Concept** | A reusable, user-facing, autonomous unit of dynamic functionality defined by a name, purpose, operational principle, relational state, and actions. |
| **Purpose** | An evaluable, need-focused rationale explaining why a concept exists and what standalone value it delivers to the user. |
| **Operational Principle (OP)** | An archetypal story or scenario demonstrating how a concept's actions alter state to fulfill its intended purpose. |
| **Specificity** | The design constraint that a concept must address exactly one user purpose and never bundle separable goals. |
| **Completeness** | The property that a concept encapsulates every action and state component required to satisfy its purpose end-to-end. |
| **Independence** | The absence of intrinsic dependencies between concepts, allowing each to be understood and operated in isolation. |
| **Intrinsic Dependency** | A structural reference or call embedded within a component's own definition or implementation that mandates the presence of another component. |
| **Extrinsic Dependency** | A contextual requirement where one concept relies on another solely within the composition of a specific application. |
| **Polymorphic Concept** | A concept parameterized by generic types so its behavioral logic remains decoupled from specific application objects. |
| **Permutation Invariance** | A mathematical test confirming a type is generic if swapping object identities across an execution preserves validity. |
| **State** | The runtime memory of a concept, structured as mathematical sets and relations, holding only information necessary for its actions. |
| **Synchronization (Sync)** | A compositional rule coordinating multiple concept actions to execute atomically in response to an application event. |
| **Compositional Synergy** | Emergent application value or efficiency generated when orthogonal concepts are composed together. |
| **Misfit** | A tangible failure, friction point, or incompatibility between the software form and the human or operational context. |
| **Program Family** | A set of related system variants whose valid subsets and extensions are determined by the dependency graph among their components. |

## Design moves
- **Formulate a singular, evaluable purpose for each concept**: State precisely what human need the concept satisfies; if a proposed concept addresses two distinct needs (e.g., identity verification vs. profile personalization), split it into separate concepts.
- **Draft the operational principle before designing UI widgets**: Write the archetypal, end-to-end scenario demonstrating the full lifecycle of value (e.g., selecting an item, holding it without commitment, and checking out) using semantic actions rather than button clicks or screens.
- **Replace domain-specific entities with type parameters**: Audit concept types; whenever an operation depends only on an entity's identity rather than its internal attributes, convert it into a generic type parameter (e.g., rewrite `Upvote[Post]` as `Upvote[Item]`).
- **Strip concept state down to operational memory**: Eliminate all attributes, audit trails, and domain ontologies that are not actively read or branched on by an action within the concept; delegate external metadata to other concepts.
- **Model conditions as set memberships rather than boolean flags**: Represent state partitions as subsets (e.g., `Pending: set Invitation`) rather than boolean properties (e.g., `isPending: Invitation -> Bool`) to simplify relational expressions and enforce state invariants.
- **Prefer unordered sets over sequences**: Use sets for collections unless the explicit user manipulation of order (e.g., a chatbot dialogue transcript) is fundamental to the concept’s operational principle.
- **Factor out reusable lifecycle policies**: Separate cross-cutting temporal or operational constraints (such as session duration, access expiration, or rate limiting) into standalone utility concepts like `ExpiringResource`, binding them via synchronizations.
- **Compose application behaviors strictly at the synchronization layer**: Wire concepts together using `sync` declarations without modifying the underlying concept states or adding direct method calls between concepts.
- **Derive training and UI navigation from the extrinsic dependency graph**: Order user onboarding and interface information architecture according to extrinsic dependencies, introducing foundational concepts (e.g., `Post`) before concepts that build upon them (e.g., `Comment`).
- **Remove operational hurdles to streamline the primary scenario**: Identify and eliminate prerequisites within an operational principle (e.g., replacing manual contact lookup and synchronous call acceptance with asynchronous URL meeting links).

## Failure modes
- **Purpose Entanglement / Multiplexing**: Combining multiple separable purposes into one concept locks distinct user intentions together (e.g., Facebook Reactions entangling upvoting with affective feedback to the author; Facebook Friending bundling access control with feed curation). Users cannot execute one intent without triggering unwanted side effects.
- **Inverted Intrinsic Dependencies**: Embedding references from a core entity to an auxiliary entity (e.g., defining a `Post` class that contains a list of `Comment` objects). This violates Parnas's rule, preventing the core concept from existing as a standalone subset without its dependent.
- **Incomplete Increments / Fragmented User Stories**: Implementing sliced functional steps that deliver no standalone value (e.g., building user registration without authentication lookup, or recording daily attendance without summaries). The resulting fragments cannot be evaluated against a coherent purpose.
- **Ontology Creep in Concept State**: Treating concept state as an exhaustive domain database (e.g., storing borrower contact info and book publication metadata inside a library `Hold` concept). This couples concepts together and introduces redundant, fragile synchronization requirements.
- **Semantic Mismatch & False Metaphors**: Assigning a familiar concept label to functionality whose operational principle violates user expectations (e.g., Melania Trump favoriting a critical tweet under the belief that "Favorite" functioned as a private bookmark rather than a public endorsement).
- **Friction-Riddled Operational Principles**: Retaining high-friction steps in core interaction workflows (e.g., Skype requiring contact searches and live answering vs. Zoom's direct meeting URL), creating cognitive and procedural barriers that lead to user abandonment.
- **Class-Concept Conflation**: Treating concepts as traditional object-oriented classes with instance methods and static registries. This scatters state validation, encourages tight coupling across class hierarchies, and destroys the independence of the conceptual unit.

## Quotes
- "These concepts are simple if you think about software in the way suggested by this paper. Programmers do not commonly do so." — David Parnas (1979), quoted in [01-essence-tutorials.txt](sources/text/01-essence-tutorials.txt#L97)
- "If you can’t use A without B, you should never want to use A without B." — Daniel Jackson, [01-essence-tutorials.txt](sources/text/01-essence-tutorials.txt#L186)
- "The new idea in concept design is that modularity is born not in the code, but in the function of the software. If you can structure an app’s functionality in a modular way, then you can carry over that modularity to the code." — Daniel Jackson, [01-essence-tutorials.txt](sources/text/01-essence-tutorials.txt#L252-L254)
- "The beginning of wisdom for a designer is to stop asking “what?” and start asking “why?”." — Daniel Jackson, [01-essence-tutorials.txt](sources/text/01-essence-tutorials.txt#L586)
