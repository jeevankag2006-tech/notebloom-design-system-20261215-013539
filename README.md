# NoteBloom · Design System

> A reusable Figma component library for a student study planner, built for the Workora UI/UX Design internship — Task 06.

![Figma](https://img.shields.io/badge/Figma-Design%20System-4338CA)
![JavaScript](https://img.shields.io/badge/JavaScript-Plugin%20API-F7DF1E)
![Version](https://img.shields.io/badge/version-1.0.0-0F766E)

**Author:** Jeevan V · **Milestone:** Design System & Components

[Open Figma design file](https://www.figma.com/design/6eNFkoLH5lEiLouthXQBkp) · [Component specifications](docs/components.md) · [Validation checklist](docs/validation.md)

## 01 — Overview

NoteBloom consolidates inconsistent visual patterns into a single, editable source of truth. The local development plugin generates native Figma variables, text and effect styles, Auto Layout components, component sets, and a documentation handbook. It does not require an API key, external service, or npm installation.

## 02 — Design foundations

| Role | Color | Usage |
|---|---|---|
| Primary | `#4338CA` | Main actions and active navigation |
| Secondary | `#0F766E` | Supporting actions |
| Background | `#F7F7F9` | Subtle page surfaces |
| Text | `#17171F` | Main content |
| Success | `#1E7B45` | Positive feedback |
| Warning | `#9A5B00` | Caution |
| Error | `#C0392B` | Validation and errors |
| Information | `#1D63B8` | Informational feedback |

The source includes 20 primitive colors, 27 semantic aliases, 8 Inter text styles, 8 spacing values, 5 corner radii and 2 shadow styles. See [tokens.csv](tokens.csv) for exact foundation values.

## 03 — Component library

| Component set | Variants | Properties |
|---|---:|---|
| Button | 9 | Type × State |
| Input field | 4 | State |
| Dropdown | 3 | State |
| Modal | 2 | Actions |
| Navbar | 3 | Active |
| **Total** | **21** | **5 component sets** |

All five sets are designed with Auto Layout and reusable native components. Modal and navbar examples reuse button instances.

## 04 — Design process

The supplied practice audit identifies inconsistent buttons, typography, fields, and dialogs. The library standardizes those patterns using semantic tokens, explicit state variants and shared component anatomy.

<details>
<summary>View the supplied UI audit reference (not a generated Figma preview)</summary>

![Supplied NoteBloom UI audit](ui-audit.png)

</details>

## 05 — Generate the Figma library

### Prerequisites

- Figma Desktop with permission to use development plugins.
- A blank Figma Design file.
- Inter Regular, Semi Bold and Bold available in Figma.
- Git (optional, for cloning).

### macOS Terminal

```bash
git clone https://github.com/jeevankag2006-tech/notebloom-design-system-20261215-013539.git
cd notebloom-design-system-20261215-013539
open .
```

1. Open the linked Figma design file, or create a fresh blank Design file.
2. Select **Plugins → Development → Import plugin from manifest**.
3. Choose `manifest.json` from this repository.
4. Run **NoteBloom Design System Builder** once.
5. Inspect the three generated pages: **Tokens**, **Components**, and **Documentation**.
6. Share the completed Figma file with view access and test the link in a private browser.

## 06 — Repository structure

```text
.
├── code.js                 # Native Figma library generator
├── manifest.json           # Development plugin configuration
├── tokens.csv              # Foundation token reference
├── ui-audit.png            # Supplied audit reference
├── README.txt              # Quick-start instructions
├── docs/
│   ├── components.md       # Component anatomy and usage
│   └── validation.md       # Accessibility and handoff checks
├── scripts/
│   └── validate.mjs        # Offline source checks
└── package.json            # Optional validation command
```

## 07 — Quality and accessibility

Run optional offline checks with Node.js:

```bash
npm test
```

The design targets WCAG AA text contrast for enabled controls. Disabled states are deliberately subdued. Feedback should use labels in addition to color; keyboard behavior must be verified in the consuming product.

## 08 — Submission status

The generator source and design specification are available in this public repository. Native Figma generation and visual review must be completed in Figma Desktop; they have not been independently verified. Hover states are visual variants, not prewired prototype interactions. The linked Figma file is the intended final deliverable, not a claim of completed execution.

**Workora milestone:** Design System & Components.
