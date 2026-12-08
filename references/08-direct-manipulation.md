## Core claim
Digital product complexity must be structured around real-world domain objects (nouns) before defining procedural task flows, interactions, or screen layouts (verbs and canvases). Because human cognition and software engineering architectures both model environments through discrete, recognizable entities with persistent attributes and relationships, anchoring UX to domain objects creates inherently intuitive, scalable systems. Designing "objects first" ensures that interfaces match users' mental models, navigation emerges organically from content, and UX specifications align directly with backend data models.

## Mechanism
1. **Cognitive Primacy of Entities (Resource Before Representation):** Human perception parses environments into persistent, identifiable things before contemplating potential operations. Modeling UI around domain objects rather than procedural tasks matches real-world cognition, reducing cognitive load and disorientation.
2. **Structural Correspondence (Front-End/Back-End Parity):** Modern backend engineering organizes systems into object-oriented models (entities, attributes, relationships, encapsulation). Defining UI along noun boundaries establishes a shared vocabulary and 1:1 structural correspondence between database schemas, API payloads, and interface components.
3. **Contextual Navigation (The Fire Escape Principle):** Users prioritize interacting directly with visible on-page content objects over inspecting abstract chrome; global navigation bars and search inputs act primarily as emergency fallback routes ("fire escapes"). Bidirectional nesting of related objects enables persistent exploration without dead ends.
4. **Content-Out Prioritization:** Decoupling an object’s structural content from its visual styling or viewport placement forces teams to determine the essential hierarchy of information (via forced linear ranking) before addressing responsive layouts, progressive disclosure, or graphic aesthetics.
5. **Emergent Behavior via Entity Composition:** Actions, task flows, and conditional business logic are operations applied to entities, not standalone architectural pillars. Clarifying an object's states and relationship cardinalities (1:1, 1:N, N:M) resolves interaction edge cases before interface sketching begins.
6. **Gall’s Law of UX Complexity:** Complex, usable digital environments cannot be designed top-down from canvas wireframes; they must evolve from a lean, verified system of modular, reusable objects that can scale without breaking layout templates.

## Vocabulary
| Term | Definition |
| :--- | :--- |
| **Object** | A discrete, recognizable real-world or domain concept within the user’s mental model (e.g., Recipe, Challenge, Product) that possesses attributes, states, and relationships. |
| **Object-Oriented UX (OOUX)** | A design philosophy and methodology that defines domain objects, attributes, and relationships prior to designing user flows, wireframes, or screen layouts. |
| **Object Mapping** | A visual, low-fidelity modeling process used to identify core objects, catalog their content and metadata, nest relationships, and prioritize components. |
| **Core Content** | The intrinsic informational elements (text, media, direct data) that define and substantiate an object instance. |
| **Metadata** | Structured attributes of an object utilized primarily for querying, filtering, sorting, or categorizing instances (e.g., status, author, timestamps). |
| **Nested Object** | A secondary domain object embedded within a parent object to establish contextual relationships and enable traversal between instances. |
| **Contextual Navigation** | Inline pathways between related objects that allow users to pivot across system concepts directly through content rather than global menus. |
| **Display Mechanism (View)** | A UI presentation pattern (e.g., calendar, map, list, gallery) used to render collections of objects, distinct from the objects themselves. |
| **Forced Ranking** | The strict, single-column linear ordering of an object's elements by user priority, executed independently of spatial screen layout. |
| **Object State** | A distinct phase in an object’s lifecycle (e.g., draft, active, closed) that determines its visible attributes and permissible user actions. |

## Design moves
1. **Extract nouns from strategic briefs and user stories:** Highlight every noun in project goals and problem statements. Isolate recurring nouns as candidate objects while discarding abstract fluff (e.g., "exposure," "synergy").
2. **Disentangle objects from display mechanisms:** Identify collections that masquerade as entities. Treat maps as location views, calendars as event views, and catalogs as product lists; model the underlying entity rather than its container.
3. **Map object lifecycles and states upfront:** Enumerate every state an object can occupy across its lifecycle (e.g., Challenge: *posted*, *in progress*, *closed*, *closed with feedback*) to surface state-dependent attributes and conditional logic before wireframing.
4. **Segregate core content from metadata:** For each object, catalog its constituent elements. Categorize intrinsic assets (text, images, media) separately from sortable/filterable metadata (dates, tags, metrics, prices).
5. **Cross-nest objects to engineer relationship webs:** Systematically test each object against every other object to identify 1:1, 1:N, and N:M relationships. Nest related child objects inside parent object templates to create bidirectional navigational paths.
6. **Execute forced ranking prior to layout:** Order every attribute and nested object in a strict vertical sequence from most critical to optional. Resolve information hierarchy before introducing grids, column spans, or collapsed accordions.
7. **Defer visual layout, global navigation, and cover pages:** Prohibit early wireframing of homepages, persistent headers, hamburger flyouts, or decorative containers until the underlying object ecosystem is structurally mapped and approved.
8. **Facilitate cross-functional IA working sessions:** Conduct collaborative mapping sessions with engineers, product managers, and content strategists using sticky notes or digital boards to expose knowledge gaps and align front-end concepts with backend database schemas.

## Failure modes
1. **Frankenstein UX (Siloed Template Syndrome):** Slicing design work by procedural screens or isolated sprint templates causes the same domain object to be represented with conflicting attributes, terminology, and interaction models across different pages.
2. **Navigational Dead Ends (The Broken Web):** Failing to nest related objects within content views leaves users stranded at the end of a page, forcing repetitive round-trips to top-level navigation, hamburger menus, or search bars.
3. **Action-First Brittleness:** Designing around task flows (e.g., "compare," "filter," "checkout") without establishing underlying nouns leads to volatile interfaces that break whenever procedural requirements or business rules shift.
4. **Developer-Designer Impedance Mismatch:** Designers produce mockups structured around arbitrary canvas containers, forcing developers to reverse-engineer data models; this creates communication friction, redundant code, and expensive late-stage database refactoring.
5. **View-as-Object Conflation:** Mistaking a view (e.g., dashboard, calendar, library) for an object creates duplicate, disconnected data representations and obscures core information architecture.
6. **Premature Implementation Traps:** Focusing early on layout trivia (flyout behavior, responsive canvas breakpoints, header icons) creates superficial consensus while concealing fatal ambiguity in data relationships and content availability.

## Quotes
- "Always separate thinking about real-world things from the documents which describe those things. Resource before representation." — Mike Atherton (quoted in *04-ooux-ooux-article.md*, line 63)
- "That’s OOUX: putting object design before procedural action design, and thinking about a system through the lens of the real-world objects in a user’s mental model... not digital-world actions..." — Sophia V. Prater (*04-ooux-ooux-article.md*, line 75)
- "We go to content on the page first. The top navigation is the fire escape." — Val Jencks (quoted in *04-ooux-ooux-article.md*, line 98)
- "Instead of slicing up a system by verbs, OOUXers slice by nouns. As it turns out — this is how developers work too — object-orientedly." — Sophia V. Prater (*04-ooux-what-is-ooux.md*, lines 11-12)
