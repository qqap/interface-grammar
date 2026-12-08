## Core claim
Digital products must be architected around the discrete, real-world conceptual entities (nouns) that compose the user's mental model and problem domain before defining procedural flows, visual layouts, or features (verbs). Structuring systems around objects, their internal attributes, and their mutual relationships creates resilient software with native contextual navigation while establishing direct structural correspondence between user mental models, front-end interfaces, and backend databases. Prioritizing objects over pages and tasks eliminates accidental complexity, curbs feature creep, and prevents expensive downstream architectural rework.

## Mechanism
1. **Cognitive Object Precedence**: Human cognition naturally parses environments into persistent, recognizable entities before evaluating available actions. Interfaces that anchor users in clear, recognizable domain objects reduce cognitive load, whereas interfaces structured strictly around procedural task flows force users to reverse-engineer what entity they are manipulating.
2. **Resource-Representation Decoupling**: The conceptual domain entity (the resource) exists independently of any viewport, page layout, or UI presentation (the representation). Decoupling domain objects from device-specific wrappers ensures that the system's underlying information architecture remains stable across viewports, breakpoints, and platform contexts.
3. **Action Subordination to Entities**: Actions (verbs such as filter, compare, comment, purchase) are functional affordances that belong to specific objects (nouns), rather than standalone destinations. Defining objects first grounds features within distinct entities, preventing fragmented, duplicate, or orphaned functionality.
4. **Relational Contextual Navigation**: When relationships between objects are explicitly modeled, objects nest within one another bidirectionally, forming an organic navigation graph. Users navigate directly through interrelated content (e.g., Recipe $\leftrightarrow$ Chef $\leftrightarrow$ Ingredient) rather than relying on top-level menus, search queries, or back buttons to escape dead ends.
5. **Structural Isomorphism Across Disciplines**: Object-oriented UX creates a 1:1 structural correspondence between the user's mental model, the designer's components, and the engineer's domain classes/database tables. This shared ontology eliminates translation friction between UX and backend engineering, simplifying API design and data encapsulation.
6. **Conservation of Complexity**: System complexity cannot be eliminated; it can only be handled early by the product team or suffered later by the user and engineering team. Unresolved domain ambiguities, entity boundaries, and relational logic during early architecture leak downstream into fragile UI states, contradictory requirements, and broken task flows.
7. **Forced Sequential Prioritization**: Forcing a strictly linear, sequential hierarchy on object elements (core content, metadata, nested entities) isolates functional importance from visual canvas positioning. This ranking predicts which content must survive viewport constraints, responsive collapsing, and progressive disclosure patterns.

## Vocabulary

| Term | Definition |
| :--- | :--- |
| **Object** | A recognizable, meaningful domain entity within a user's mental model (e.g., Challenge, Solution, Product) that contains discrete data and bounded behaviors. |
| **Object-Oriented UX (OOUX)** | A methodology that designs digital systems by defining core domain entities, attributes, and relationships before detailing procedural tasks, screens, or UI layouts. |
| **Object Mapping** | The visual modeling process of breaking a system into core objects, defining their content and metadata, mapping mutual relationships, and enforcing element hierarchy. |
| **Core Content** | The substantive, intrinsic payload elements of an object, such as body text, titles, videos, and images. |
| **Metadata** | Structured attributes of an object used primarily for sorting, filtering, categorization, and state tracking (e.g., date, status, author, budget). |
| **Nested Object** | A secondary domain entity embedded within a parent object's template, establishing an interactive relationship and lateral navigation pathway between the two instances. |
| **Contextual Navigation** | An architectural mechanism that allows users to traverse an application by jumping laterally through interconnected, related content objects without returning to global menus. |
| **Display Mechanism (View)** | A UI presentation format (e.g., calendar, map, catalog, dashboard) used to visualize collections of an underlying object, rather than being an object itself. |
| **Object State** | A distinct operational or lifecycle phase of an object (e.g., posted, in-progress, closed) that dictates which attributes, nested objects, and actions are accessible. |
| **Forced Ranking** | A strict, non-spatial prioritization exercise ordering an object's elements sequentially from most to least critical to determine progressive disclosure. |
| **ORCA** | An iterative OOUX methodology breaking systems into four foundational pillars: Objects, Relationships, Calls-to-action, and Attributes. |
| **Just-Enough Design Up-Front (JEDUF)** | A balanced architectural phase exposing system-level entities, rules, and complexity early in collaboration with developers, avoiding both waterfall bloat and blind agile churning. |

## Design moves
- **Extract nouns directly from project goals and user stories**: Highlight domain nouns in requirements and briefs to identify candidate objects; discard abstract concepts that represent qualitative outcomes (e.g., "exposure," "efficiency") rather than concrete system entities.
- **Filter out display mechanisms masquerading as domain entities**: Reject terms like "library," "calendar," "map," or "catalog" as primary objects; classify them as view configurations or collections of actual objects (e.g., solutions, events, locations, products).
- **Reify recurring actions into discrete objects**: Identify high-frequency user actions or verbs (e.g., "commenting on," "following up," "rating") and instantiate them as first-class domain objects with their own attributes, authors, and states.
- **Deconstruct objects into core content versus metadata**: Partition object data into intrinsic payloads (core text, images) and structured attributes (dates, numeric metrics, tags) to isolate what users consume from how users sort, filter, and organize.
- **Map bidirectional nested object relationships**: Systematically evaluate every object against every other sibling object to determine relational nesting (e.g., Challenge nests Solutions; Solution nests Products and Brands), forming a traversable web of contextual navigation.
- **Enforce strict single-column forced ranking before wireframing**: Arrange all core content, metadata attributes, and nested references into an ordered sequential hierarchy before committing to multi-column spatial layouts, cards, or styling.
- **Model object lifecycle states explicitly**: Define each status state an object moves through across its lifecycle (e.g., posted, in progress, closed, resolved) and document how attribute visibility, validation rules, and allowable actions change per state.
- **Derive navigation and screen templates from the object graph**: Construct page structures, contextual cards, and detail templates directly from mapped object schemas, treating top-level global navigation solely as a secondary fallback.
- **Run cross-functional object mapping working sessions**: Use color-coded mapping exercises (e.g., blue for objects, yellow for core content, red for metadata) with engineering and product stakeholders to catch relational roadblocks and edge cases before visual design begins.

## Failure modes
- **Siloed Feature / Frankenstein UI**: Slicing complexity by user stories or task flows leads to disjointed, redundant interfaces where different screens reinvent identical components, metadata schemas, and interaction models.
- **Navigation Dead Ends and "Fire Escape" Dependence**: Failing to nest relational objects traps users in linear dead ends, forcing constant retreat to global search, hierarchical tree menus, or hamburger menus to locate related entities.
- **Late-Stage Architectural Churn**: Skipping upfront object modeling forces developers to reverse-engineer wireframes during development sprints, causing eleventh-hour architectural pivots, database schema rewrites, and wasted design cycles.
- **Cognitive Model Dissonance**: Building interfaces around arbitrary procedural sequences rather than real-world entity mental models creates steep learning curves, user disorientation, and high task error rates.
- **Structural Divergence Between Front-End and Backend**: When design layouts fail to match relational database schemas, APIs become inefficient, data encapsulation fails, and maintainability degrades as teams patch mismatched abstractions.
- **Premature Layout and Aesthetic Bikeshedding**: Designing wireframes or high-fidelity screens before resolving object structure derails stakeholder alignment into superficial debates over visual layout, icon styling, and component chrome while fundamental domain logic remains broken.
- **Objectification of Views**: Treating views (like a dashboard or calendar) as primary entities results in rigid, shallow systems incapable of adapting to responsive viewports, alternate platforms, or modular extensions.

## Quotes
- "Always separate thinking about real-world things from the documents which describe those things. Resource before representation." — Mike Atherton, quoted in *Object-Oriented UX* ("Mobile first, content first, and objects first")
- "We go to content on the page first. The top navigation is the fire escape." — Val Jencks, quoted in *Object-Oriented UX* ("OOUX is powerful")
- "Instead of slicing up a system by verbs, OOUXers slice by nouns. As it turns out — this is how developers work too — object-orientedly." — Sophia V. Prater, *What is OOUX?* ("What is OOUX?")
- "We know every complex system that works starts with a simple system that works." — Certified OOUX Strategists, *OOUXer Manifesto* (Tenet 8: "Strategic iteration")
