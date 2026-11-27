# Visual QA

## 2026-11-27 · Default product template

The default design uses a white canvas, open supporting sections, and soft fills for the product preview and tool work area. Inputs and the upload drop zone retain visible 1px boundaries. The layout takes its approach to page separation from [the Markdown to Word reference](https://mdtoword.org/).

| Surface | Viewports | Rendered checks |
| --- | --- | --- |
| SaaS home, English and Chinese | 1440 × 900, 768 × 1024, 390 × 844, 320 × 844 | Centered introduction, early preview, open outcomes and steps, readable locale control and footer, no horizontal overflow |
| Tool home in an isolated local copy | 1440 × 900 English, 390 × 844 Chinese | Complete work area and action in the first viewport, no SaaS header action |
| Text and upload references | 1440 × 900 and 390 × 844 | Visible work area, action, and constraints. Text counting returned 9 characters and 2 words for `Ship Lean`. The upload route is a layout fixture. |
| Pricing | 768 × 1024 and 390 × 844 | The introduction and sample plans reflow. |
| Legal templates | 1440 × 900 and 390 × 844 | The review notice and keyboard-accessible contents render alongside the lighter site shell. |

Browser checks covered FAQ disclosure by keyboard and touch, hover feedback, the text field focus ring, the workflow anchor, and locale switching. Screenshots used reduced-motion emulation and are available in the local `shiplean-default-template` visualization folder.

The globe language switcher was tested at 1440px, 390px, and 320px. Chromium covered keyboard navigation and outside dismissal. WebKit covered touch dismissal and navigation. Chromium also switched languages with JavaScript disabled. Screenshots are in the local `shiplean-language-switcher` visualization folder.

FAQ headings are centered above left-aligned questions and answers. At 1440px, the SaaS FAQ grew from 672px to 976px and the Tool FAQ grew from 720px to 976px. Answers use a 768px maximum. Keyboard disclosure was verified at desktop and tablet widths, and touch disclosure at 390px and 320px. Screenshots are in the local `shiplean-faq-centered` visualization folder.

`pnpm verify` passed lint, 91 unit and contract tests, the production build, strict TypeScript checks, the SEO and internal-link smoke checks, and 12 browser tests in the default SaaS configuration. The local production build also rendered a working workflow action with sandbox disabled.

## 2026-08-27 · Previous template

Verified on 2026-08-27 against the local TanStack Start development server.

| Surface | Viewport | Result |
| --- | --- | --- |
| English home | 1440 × 1000 | Compact top navigation and a single vertical reading axis: hero copy, Quick Start panel, repository evidence, workflow, and product boundaries |
| Chinese home | 1440 × 1000 | Chinese document language and localized hero content rendered without console errors |
| English home | 390 × 844 | The same top-to-bottom sequence is preserved with no horizontal overflow |
| Local sandbox login | 1280 × 900 | Login action completed and navigated to the protected dashboard |

Browser console was free of application warnings and errors on the English desktop, Chinese desktop, mobile, login, and protected dashboard checks.

Repository verification: `pnpm verify` passed all 10 tests, client and server production builds, strict TypeScript, and the fresh-server smoke test.
