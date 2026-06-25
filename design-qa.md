**Source Visual Truth Path**
- Entrance reference: `C:\Users\박형준\Desktop\포트웹자료들\컨셉 사진\입구-문닫힘.png`
- Main hall reference: `C:\Users\박형준\Desktop\포트웹자료들\컨셉 사진\메인홀.jpg`
- Exit reference: `C:\Users\박형준\Desktop\포트웹자료들\컨셉 사진\출구1.png`
- Prototype assets: `C:\Users\박형준\Desktop\PortWeb\src\assets\images\web\admission-ticket.jpg`, `C:\Users\박형준\Desktop\PortWeb\src\assets\images\web\hall-bright.jpg`, `C:\Users\박형준\Desktop\PortWeb\src\assets\images\web\hall-arch.jpg`, `C:\Users\박형준\Desktop\PortWeb\src\assets\images\web\hall-exhibit.jpg`, `C:\Users\박형준\Desktop\PortWeb\src\assets\images\web\exit-hall.jpg`

**Implementation Screenshot Path**
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\prototype-entrance.png`
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\prototype-about.png`
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\prototype-project-detail.png`
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\prototype-behind.png`
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\prototype-lab.png`
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\prototype-exit.png`

**Viewport**
- Desktop viewport, 1280 x 720.

**State**
- Entrance before entry, entered About HJ state, Project Hall detail panel, Behind the Exhibit, Lab Notes, and Exit/contact state.

**Full-View Comparison Evidence**
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\comparison-entrance.png`
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\comparison-project-hall.png`
- `C:\Users\박형준\Desktop\PortWeb\qa-captures\comparison-exit.png`

**Focused Region Comparison Evidence**
- Entrance: copy and doorway crop were checked against `comparison-entrance.png`.
- Project Hall: glass cases, center emphasis, and detail panel were checked against `comparison-project-hall.png`.
- Exit: doorway image, right contact panel, and left journey map clearance were checked against `comparison-exit.png`.

**Findings**
- No actionable P0/P1/P2 findings remain.

**Required Fidelity Surface Pass**
- Fonts and typography: display hierarchy is clear; Korean headings now avoid awkward single-word wrapping in the About state. Some font choices are intentionally provisional until final brand typography is chosen.
- Spacing and layout rhythm: entrance copy, Project Hall detail panel, and Exit contact layout fit the 1280 x 720 desktop viewport without clipping important controls.
- Colors and visual tokens: warm paper, wood, gold, and dark brown tones stay aligned with the museum/exhibition art direction.
- Image quality and asset fidelity: real raster assets are used for the entrance, hall backgrounds, ticket, project thumbnails, and exit image. No CSS art replaces the key visual assets.
- Copy and content: all text is temporary and marked with `TODO copy` comments in the source.

**Patches Made Since Previous QA Pass**
- Fixed the in-app Browser screenshot blocker by adding an Edge/CDP capture script at `C:\Users\박형준\Desktop\PortWeb\scripts\capture-cdp.mjs`.
- Replaced corrupted temporary text with clean placeholder Korean copy.
- Added stable test IDs for entry, journey map, exhibit selection, and demo action.
- Reduced entrance height/copy spacing so the hint text is visible at 720px height.
- Improved Korean heading wrapping and section rhythm.
- Reworked the Project Hall detail panel as a floating exhibit explanation panel so glass cases remain visible.
- Added Exit spacing so the fixed journey map does not cover the exit message.

**Implementation Checklist**
- Build passes with `npm.cmd run build`.
- Local prototype captures were generated successfully into `qa-captures`.
- Entry flow, journey map, project detail panel, demo modal, and exit state were verified through browser automation.

**Follow-up Polish**
- Replace placeholder copy and placeholder contact links.
- Tune ticket tear timing and door-open transition once final motion direction is chosen.
- Decide whether the main-hall backgrounds should stay softly photographic or be regenerated into a cleaner no-watermark final asset set.

final result: passed
