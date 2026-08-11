# Gold Co-Lending Training - Manipal Fintech

A single-page, front-end-only learning module sequenced against the Axis Bank
Co-Lending training deck. The package is built for gold-loan sales-officer
certification and can be opened directly in a browser.

## Run it
No build step or server required.
1. Unzip the folder.
2. Open `index.html` in any modern browser.

(Optional, for local dev with a server: `python3 -m http.server` from this
folder, then visit `http://localhost:8000`.)

## Structure

```
index.html    Page shell - header, programme rail, module mount points
styles.css    Full design system (tokens, typography, components)
app.js        All content data + rendering logic (no dependencies, no build)
assets/       Role-play frames and pictorial infographics used across modules
```

## Content sequence

| Part | Focus | Modules |
|---|---|---|
| **I - Co-Lending Foundations** | Why the model matters | Co-Lending overview - BC vs Co-Lending - officer benefits - readiness pulse |
| **II - Product Training** | Loan slabs, rules and paperwork | Product Training - Document & Compliance Literacy - LTV & Rate Calculator |
| **III - Customer & Sales Excellence** | Persona, pitch and soft skills | Customer Persona - Tailored Pitches & Role Plays with video - Soft Skills & Customer Interaction - Lead Generation & Customer Understanding - Observation Checklist |
| **IV - Process, OJT & Performance** | Journey, service, KPIs and certification | Loan Journey - App Loan User Journey - After-Sales Service - OJT Evaluation & Certification - Attendance, KPI & Incentive - Completion Record |

There are no graded knowledge checks or multiple-choice tests anywhere in
the module - every screen is built to teach through content, structured
visuals (icons, tables, an illustrated branch-journey timeline), and
pictorial infographics, plus light click-to-reveal / calculator interaction, rather than scoring
right/wrong answers. The readiness pulse and observation checklist are both
self-rated, not graded.

## Editing content

All copy, quiz questions, checklist items and simulator defaults live in the
`LEVELS` array at the top of `app.js` - nothing is hard-coded into the HTML.
To retheme a loan product, add a module, or change scoring thresholds, edit
that array and the small `state` object beneath it; the renderer functions
below are generic per module `type` (`intro`, `survey`, `content`, `calculator`,
`journey`, `playbook`, `checklist`, `simulator`, `certificate`) and do not
need to change for ordinary content edits. Icons are drawn from the small
inline `ICONS` set at the top of `app.js` - reference an icon by key on any
module, stat, card, persona, document, journey step, or checklist category.

## Notes
- Progress and scores are held in memory only (no backend, no local storage)
  - a refresh resets the session by design, so this is safe to demo on a
  shared machine.
- The KPI/incentive figures in Level 4 are illustrative for practice, not a
  real payout schedule.



