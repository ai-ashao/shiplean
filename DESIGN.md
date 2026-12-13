# ShipLean interface language

This file defines the starter preview's identity, not a mandatory palette for every product. Shared rules live in [design baseline](docs/design-baseline.md), with a [project design template](docs/templates/project-design.md) and [acceptance workflow](docs/design-acceptance.md). Product adaptations replace this identity with their own contract while retaining the shared quality baseline.

The starter uses a white canvas and a clear reading order across its SaaS and Tool homepages.

- Canvas and working surfaces: white; soft surfaces: `#f8fafc`; borders: `#e2e8f0`.
- Primary text: `#020817`; supporting text: `#64748b`; primary actions: `#0f172a`.
- Ready and active states use muted green. Sandbox and unconfigured states use restrained amber or coral.
- Use whitespace, heading hierarchy, and shared alignment to separate sections. Supporting copy and steps can sit directly on the canvas. Use a soft fill and a 12–16px radius when a surface groups a task or marks a clickable destination.
- Keep neutral 1px boundaries where they distinguish fields, upload zones, and table cells. Use visible hover, open, and keyboard focus states on interactive surfaces.
- The compact sticky header uses a white surface. Mobile keeps the brand, locale switch when available, and the mode's primary action within reach. The footer uses a muted fill to mark the end of the page.
- A globe button opens the language choices on pages with translated equivalents. Language names use their own languages, and a check identifies the current language.
- The SaaS homepage centers a short introduction above one interactive preview. The launch checklist pairs a navy progress panel with a white task list. The mobile layout stacks them. Demo progress resets on reload. Keep dashboard and pricing actions together below the preview.
- The Tool homepage centers its task title and subtitle above one editor. Put live results next to the input. When the tool already presents its input constraints, value signals and completion highlights, use the in-tool summary placement to avoid repeating them.
- The shared home content column is 832px wide on desktop. Use emerald for completion and the main result, with text labels for every state. FAQ rows use native disclosure with a visible focus indicator.
- Compact labels and metadata may use small type; body copy, instructions, and mobile inputs must remain comfortably readable. Large type is reserved for the public value proposition or the page's primary result.
- Inter and DM Mono remain bundled target-owned typography assets.
- The product preview and working tool provide the visual focus of their respective homepages.

The visual language may borrow general density and layout patterns from mature operational dashboards, but ShipLean owns all identity, copy, icons, and product states.

For clickable areas, link styling, arrows, and interaction states, follow `docs/ui-interaction-guidelines.md`. The guidelines leave product-specific visual styling flexible.

For page hierarchy, density, responsive composition, and complete product states, follow `docs/web-product-quality.md`.
