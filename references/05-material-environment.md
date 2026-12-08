## Core claim
Material Design formalizes user interface space as a rational three-dimensional environment where impenetrable, 1dp-thick sheets of digital paper occupy distinct coordinates along an orthogonal z-axis illuminated by dual virtual light sources. Surface hierarchy and spatial separation are communicated exclusively through cast shadows and parent-child coordinate inheritance rather than simulated surface coloration or arbitrary layering. System and user interactions trigger predictable dynamic elevation offsets and strictly planar shape transformations while enforcing collision avoidance across all spatial boundaries.

## Mechanism
1. **Euclidean Coordinate Space**: The environment operates in an $(x, y, z)$ coordinate space where the positive z-axis extends perpendicularly from the display plane toward the viewer. Planar coordinates $(x, y)$ define layout dimensions in density-independent pixels (dp), while the z-axis specifies depth, layering, and physical elevation.
2. **Invariant Material Geometry**: Every sheet of material has an invariant thickness of exactly 1dp (equivalent to 1px at 160 dpi) and is completely flat, solid, and opaque. Material can vary arbitrarily in width and height along the $(x, y)$ plane, but it cannot bend, fold, or warp through the z-dimension.
3. **Dual Virtual Light Illumination**: The environment is illuminated by two fixed virtual light sources: a directional key light that casts directional shadows and an ambient light that casts soft, omnidirectional shadows. The composite shadow rendered behind a surface is the mathematical product of both lights blocked across the elevation differential between the caster and receiver.
4. **Elevation as Sole Shadow Determinant**: Elevation is measured along the z-axis from the front face of one surface to the front face of another. Cast shadows provide the only visual indicator of surface separation; increasing elevation increases shadow size and blur radius, while decreasing elevation produces crisper, narrower shadows.
5. **Physical Impenetrability and Input Occlusion**: Material elements cannot occupy the same coordinate point in space simultaneously and cannot pass through one another when translating across $x$, $y$, or $z$. Because sheets are solid, touch and pointer events cannot penetrate material; input events are intercepted entirely by the foreground element.
6. **Resting Elevations and Platform Scaling**: Every component possesses a fixed baseline resting elevation ($z_{\text{rest}}$) dictated by its semantic role. Resting elevations remain invariant within an application, but scale across device environments based on physical screen depth (desktop resting elevations are calibrated 2dp below touch values, while TV environments employ deeper scales).
7. **Dynamic Elevation Offsets**: Interactive states (hover, focus, press, drag) apply uniform dynamic elevation offsets ($\Delta z$) to propel components to target elevations ($z_{\text{target}} = z_{\text{rest}} + \Delta z$). Components must return elastically to their resting elevation as soon as the triggering gesture or event concludes.
8. **Hierarchical Transform Inheritance**: UI elements exist in strict single-parent trees where children inherit transformations (position, rotation, scale, elevation) from their parent. Sibling elements at the same hierarchical tier maintain relative coordinate alignment and translate in tandem; children maintain minimal z-separation from their parent, forbidding external layers from inserting between them.
9. **Root-Parented Decoupling**: Global architectural components (App Bars, Navigation Drawers, Floating Action Buttons, Dialogs) are parented to the viewport root rather than scrolling content containers, isolating their coordinates from content translations.
10. **Topological Surface Boundaries (Seams vs. Steps)**: Coplanar sheets joined across a shared boundary form a *seam* and translate as a single physical body. Sheets overlapping at different z-elevations form a *step*, permitting independent translation and layering.
11. **Collision Interference Resolution**: Because sheets cannot intersect, dynamic elevation changes that risk spatial interference must be resolved through layout architecture (e.g., placing buttons outside content streams) or active component evacuation (e.g., translating a FAB off-screen when a snackbar enters or a card lifts).

## Vocabulary
| Term | Definition |
| :--- | :--- |
| **Material** | A solid, impenetrable 1dp-thick digital surface that displays content, transforms along the x/y plane, and casts shadows. |
| **Elevation** | The relative depth or distance between two material surfaces measured from front to front along the z-axis in dp. |
| **Resting Elevation** | The default, non-interactive z-axis position assigned to a component to establish its baseline hierarchy. |
| **Dynamic Elevation Offset** | The fixed delta elevation an element targets relative to its resting state when activated by user input or system events. |
| **Key Light** | A directional virtual light source that creates sharp, directional cast shadows indicating source orientation. |
| **Ambient Light** | An omnidirectional virtual light source that creates soft, diffuse shadows from all angles. |
| **Composite Shadow** | The combined visual shadow produced by key and ambient lights, acting as the sole cue for z-separation. |
| **Seam** | An edge-to-edge junction between two coplanar sheets of material that binds them to move together in unison. |
| **Step** | An overlap between two sheets of material residing at different z-elevations, allowing independent movement. |
| **Floating Action Button (FAB)** | A promoted circular material sheet parented to the root layer representing a single primary action. |
| **Parent-Child Hierarchy** | A structural tree where a child inherits transformations (position, scale, elevation) from a single parent entity. |
| **Impenetrability** | The physical law dictating that material sheets cannot intersect, pass through one another, or allow touch input to leak through. |
| **Responsive Elevation** | The property of a component to dynamically alter its z-axis position in direct response to user interaction or state changes. |

## Design moves
- **Calibrate elevations against the canonical scale**: Enforce precise z-axis assignments based on component tier:
  - *24dp*: Dialogs, Pickers.
  - *16dp*: Navigation Drawers, Right Drawers, Modal Bottom Sheets.
  - *12dp*: Floating Action Button (pressed state).
  - *9dp*: Submenus (+1dp for each sequential nested submenu).
  - *8dp*: Bottom Navigation Bars, Context Menus, Cards (dragged/picked-up state), Raised Buttons (pressed state).
  - *6dp*: Floating Action Button (resting state), Snackbars.
  - *4dp*: Top App Bars.
  - *3dp*: Refresh Indicators, Search Bars (scrolled state).
  - *2dp*: Cards (resting state), Raised Buttons (resting state), Search Bars (resting state).
  - *1dp*: Switches.
- **Offset resting elevations by -2dp on desktop**: Decrement canonical touch resting elevations by 2dp when deploying to desktop and mouse-driven interfaces (e.g., resting raised buttons sit at 0dp desktop vs. 2dp mobile; pressed raised buttons sit at 2dp desktop vs. 8dp mobile).
- **Express z-axis motion via shadow blur rather than color tinting**: Calculate elevation separation strictly using key and ambient shadow spreads; never simulate depth, elevation, or layers by coloring, tinting, or bordering the material sheet.
- **Enforce interaction return loops**: Ensure any component modified by dynamic elevation offsets (such as a card lifted to 8dp on press or a FAB lifted to 12dp) immediately animates back to its resting elevation upon event release or cancellation.
- **Separate independent scrolling planes using Steps**: Place overlaying surfaces and floating controllers at distinct z-elevations from scrolling canvas sheets so their translation cycles remain decoupled.
- **Bind synchronized panels using Seams**: Align coplanar sheets edge-to-edge along a shared seam when they are required to scroll, translate, or resize as a single physical entity.
- **Orchestrate collision evacuation for overlapping controls**: Move a resting FAB (+6dp) laterally off-screen or fade it out when transient elements (like a +6dp Snackbar) enter its screen quadrant or when an underlying card elevates to +8dp.
- **Anchor FABs exclusively to semantic Steps and Seams**: Position a FAB straddling a boundary only when its operation directly modifies both adjoining sheets; never introduce decorative seams solely to provide a button anchor.
- **Terminate gesture propagation at the surface boundary**: Ensure the input handler of every material sheet consumes touch/click events across its full $(x, y)$ boundary to prevent ghost activations on underlying surfaces.
- **Confine material transformations to the planar axes**: Animate sheet expansion, contraction, splitting, and healing strictly along $x$ and $y$ vectors without introducing perspective tilt, curling, or rotational deformation out of plane.

## Failure modes
- **Depth Ambiguity through Shadow Inversion**: Applying identical or hardcoded shadow parameters to elements at differing functional hierarchies makes it impossible for users to judge layer depth, causing transient dialogs or menus to blend indistinguishably into canvas surfaces.
- **Motion Confusion (Z-Axis vs. Planar Scaling)**: Animating an element's $(x, y)$ dimensions without maintaining a constant shadow causes users to perceive the object as moving along the z-axis (approaching the camera) rather than expanding its canvas bounds.
- **Ghost Input Bleed-Through**: Failing to treat material as a solid, input-blocking volume allows tap and drag gestures to pass through elevated sheets (such as modal sheets or dialogs), triggering accidental mutations in background content.
- **Physical Intersection and Clipping Artifacts**: Disregarding the rule of mutual impenetrability causes animating sheets to clip through elevated components (e.g., an elevated card cutting through an App Bar or FAB), destroying the illusion of a tangible physical environment.
- **Topological Confusion via Decorative Seams**: Slicing a unified sheet with a faux seam to anchor a FAB misleads users into expecting independent or dual-pane behavior from what is functionally a single content container.
- **Hierarchical Decoupling in Container Animations**: Parenting child elements to the viewport root rather than their container sheet causes child elements to remain floating in screen space while their visual container scrolls off-screen.
- **Z-Index Inversion and Occlusion Traps**: Hardcoding arbitrary z-index values without adherence to dynamic offsets causes lower-tier components (such as an 8dp picked-up card) to occlude higher-priority persistent UI (such as an App Bar resting at 4dp) without proper collision handling.

## Quotes
- "Shadows provide important visual cues about objects’ depth and directional movement. They are the only visual cue indicating the amount of separation between surfaces." — [05-md-material-design-elevation-shadows.md#L116](sources/text/05-md-material-design-elevation-shadows.md#L116)
- "Every sheet of material occupies a single position along the z-axis and has a standard 1dp thickness, equivalent to one pixel of thickness on screens with a pixel density of 160." — [05-md-material-design-environment.md#L35](sources/text/05-md-material-design-environment.md#L35)
- "Material is solid. Input events cannot pass through material." — [05-md-material-design-material-properties.md#L83-L84](sources/text/05-md-material-design-material-properties.md#L83-L84)
- "Do not introduce a decorative seam to provide an anchoring point for an action." — [05-md-layout-principles.md#L51](sources/text/05-md-layout-principles.md#L51)
