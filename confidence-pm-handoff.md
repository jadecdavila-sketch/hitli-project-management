# Confidence-Based PM for L&D — Prototype Handoff

## Context

This is a prototype for a confidence-based project management tool designed for Learning & Development teams at Hilti. The core differentiator is a quantitative confidence score (1–100%) updated by the people doing the work, with automatic triggers when health drops — replacing vague status updates with real signal.

The product rests on three pillars:

1. **Standardized 8-stage project lifecycle** — every L&D project follows the same stages
2. **Confidence score** — real-time 1–100% rating per stage, updated by contributors, with an automatic alert trigger at <70%
3. **Risk flag system** — green / yellow / red traffic light tied to confidence thresholds

This prototype demonstrates the **core value loop**: confidence dip → alert → dashboard investigation → diagnostic drill-down → action.

---

## Hilti Brand Guidelines

### Colors

| Token | Hex | Usage |
|---|---|---|
| `hilti-red` | `#D9242E` | Primary brand color. CTAs, active states, critical alerts, logo |
| `hilti-red-dark` | `#B01E26` | Hover/pressed states on red elements |
| `hilti-red-light` | `#FDEAEA` | Light red tint for alert backgrounds, notification badges |
| `charcoal` | `#333333` | Primary text color |
| `gray-700` | `#555555` | Secondary text, labels |
| `gray-400` | `#9B9B9B` | Tertiary text, placeholders, timestamps |
| `gray-100` | `#F5F5F5` | Page backgrounds |
| `white` | `#FFFFFF` | Card surfaces, input backgrounds |
| `green` | `#2E8B57` | Confidence ≥80%, green risk flag, healthy states |
| `green-light` | `#E8F5EE` | Green flag badge background |
| `yellow` | `#E6A817` | Confidence 70–79%, yellow risk flag, caution states |
| `yellow-light` | `#FFF8E1` | Yellow flag badge background |
| `red` | `#D9242E` | Confidence <70%, red risk flag (same as Hilti red) |

### Typography

- **Font family:** `"Inter", "Helvetica Neue", Arial, sans-serif` — Load from Google Fonts: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`
- **Headings:** Semi-bold (600) or Bold (700). Uppercase only for top-level nav labels, echoing Hilti's uppercase logo.
- **Body:** Regular (400), 14–16px, line-height 1.5
- **Confidence scores:** Large and prominent (24–36px, bold), tabular numerals

### Visual Tone

- Clean, industrial, professional — no rounded playful shapes
- Border radius: 4–6px on cards, 2–4px on buttons
- Shadows: subtle (`0 1px 3px rgba(0,0,0,0.08)`)
- Generous whitespace, dense data but with breathing room
- **This should feel like a serious tool for serious work**, not a consumer app

### Logo (simplified for prototype)

- Place "HILTI" in bold uppercase white text inside a `#D9242E` rectangle in the top-left of the nav bar

---

## Flow to Prototype (5 Screens)

**Scenario:** Maya Chen (Instructional Designer) drops the confidence score on Stage 4 from 78% to 63%. David Park (Project Lead) receives the alert, investigates, and escalates.

---

### Screen 1: Confidence Update (Team Member View)

**User:** Maya Chen, Instructional Designer

**Layout:**

- **Breadcrumb:** `Projects > Sales Onboarding Program Redesign > Stage 4: Design & Development`
- **Stage header** with current confidence score displayed large: **78%** in green
- **"Update Confidence" button** → opens an inline slider
- Maya drags slider to **63%**
- UI immediately reacts:
  - Score color shifts green → yellow
  - Risk flag badge flips 🟢 → 🟡
  - Toast confirmation: *"Confidence updated to 63%. Alert sent to project lead."*
- **Required field appears:** "What changed?" — Maya types: *"SME availability fell through. Content review delayed 2 weeks. Design assets blocked."*
- Stage task checklist below (some checked, some not)
- Assignee avatars (Maya + 2 others)

**Design notes:** The confidence score is the visual hero — big number, color-coded. The "What changed?" prompt is critical; it forces articulation, not just a number drop.

---

### Screen 2: Alert Notification (Project Lead View)

**User:** David Park, L&D Project Lead

**Layout:**

- **Alert banner or notification card** at top of screen:
  - 🟡 Yellow flag icon
  - **"Confidence dropped to 63% on Stage 4: Design & Development"**
  - Project: *Sales Onboarding Program Redesign*
  - Updated by: *Maya Chen · 2 min ago*
  - Reason preview: *"SME availability fell through. Content review delayed..."*
  - CTA: **"View Project Dashboard"** button
- Show 2–3 other dimmed/read notifications below for context

**Design notes:** Lightweight transitional screen. Its only job is bridging alert → dashboard. Use Hilti red accent on the alert border to signal urgency.

---

### Screen 3: Project Dashboard

**User:** David Park (clicked through from alert)

**Layout — card-based, scannable:**

**Project Header:**
- Project name: *Sales Onboarding Program Redesign*
- Overall confidence: **71%** (yellow) — weighted average across stages
- Overall risk flag: 🟡
- Timeline: *Jan 15 – Apr 30, 2026*
- Quick stats: `8 stages | 3 completed | 12 team members | 4 pending approvals`

**Stage Pipeline (horizontal stepper):**
1. ✅ Needs Analysis (92%, 🟢)
2. ✅ Stakeholder Alignment (88%, 🟢)
3. ✅ Scope & Planning (85%, 🟢)
4. ⚠️ **Design & Development (63%, 🟡)** ← highlighted, pulsing border or yellow outline
5. ○ Review & QA (—)
6. ○ Pilot / UAT (—)
7. ○ Launch & Delivery (—)
8. ○ Impact Measurement (—)

Completed = muted/checked. Current = prominent. Future = grayed.

**Confidence Trend Graph (line chart):**
- X-axis: last 30 days
- Y-axis: 0–100%
- Line showing recent dip from ~78% → 63%
- **Dashed horizontal threshold line at 70%**, labeled "Alert Threshold"
- Area below 70% lightly shaded in yellow/red

**Key Documents & Approvals:**
- 4–5 items: *"Design Brief — Approved ✅" · "Storyboard v2 — Pending ⏳"* etc.

**Recent Activity Log:**
- *"Maya Chen updated confidence on Stage 4 to 63% · 10 min ago"*
- *"Storyboard v2 submitted for review · Yesterday"*
- *"Stage 3 marked complete · 3 days ago"*

**Interaction:** David clicks **Stage 4** in the pipeline to drill in.

**Design notes:** Most complex screen. Prioritize scannability. The trend graph is the emotional center. Use card-based layout — don't flatten everything.

---

### Screen 4: Stage Detail + Diagnostic Prompts

**User:** David Park, drilling into Stage 4

**Layout:**

**Stage Header:**
- Stage 4: Design & Development
- Confidence: **63%** (large, yellow)
- Risk flag: 🟡
- Assigned: Maya Chen + 2 (avatars)
- Deadline: *Mar 15, 2026* · 25 days remaining

**"What Changed" Callout Card:**
- Blockquote style, prominent:
- *"SME availability fell through. Content review delayed 2 weeks. Design assets blocked."*
- — Maya Chen · 10 min ago

**Diagnostic Prompts Section:**
- Header: **"Diagnostic Check"**
- 3–4 expandable prompt cards:
  1. ☐ *"Is the learning solution addressing a verified performance gap, or was it requested without needs analysis?"*
  2. ☐ *"Are all required SMEs and reviewers confirmed and available for the remaining timeline?"*
  3. ☐ *"Has scope changed since the original project brief was approved?"*
  4. ☐ *"Can any deliverables be descoped or phased to meet the deadline?"*
- David expands prompt #2, checks it, types: *"SME Dr. Reeves unavailable until March. Exploring backup SME from Product team."*

**Task Breakdown Checklist:**
- ✅ Learning objectives finalized
- ✅ Content outline approved
- ⏳ Storyboard review (blocked)
- ○ Visual design mockups
- ○ Interactive prototype
- ○ Assessment design

**Action Buttons (bottom):**
- **"Escalate to Sponsor"** — primary, Hilti red
- **"Adjust Timeline"** — secondary/outline
- **"Add Risk Note"** — tertiary/text link

**Design notes:** The diagnostic prompts are the intellectual core — they differentiate this from any generic PM tool. Make them feel like a thoughtful coach, not a compliance checkbox. The "What Changed" note should be visually prominent.

---

### Screen 5: Escalation Confirmation

**User:** David Park, taking action

**Layout — modal or slide-out panel:**

- **Escalate to:** Sarah Martinez, VP of Sales Enablement (pre-filled from RACI)
- **Priority:** High (pre-selected based on <70% confidence)
- **Summary:** Auto-populated from Maya's note + David's diagnostic response
- **Recommended Action** (editable text): *"Request backup SME assignment or 2-week timeline extension for Stage 4."*
- **"Send Escalation"** button (Hilti red)

**Post-send state (return to dashboard):**
- New entry in activity log: *"Escalation sent to Sarah Martinez re: SME availability · Just now"*
- Risk flag still 🟡, but with small badge: *"Action taken"*
- **Confidence score stays at 63%** — do NOT auto-resolve. The problem is surfaced, not solved.

**Design notes:** This closes the loop. The user should feel like they handled something efficiently in 2 minutes, not 2 meetings. Do not auto-resolve the score — that would undermine trust.

---

## The 8 Stages (Reference)

1. **Needs Analysis** — Define the performance gap and business need
2. **Stakeholder Alignment** — Get buy-in, assign RACI, confirm scope
3. **Scope & Planning** — Define deliverables, timeline, resources, success metrics
4. **Design & Development** — Build the learning solution
5. **Review & QA** — SME review, QA, accessibility check
6. **Pilot / UAT** — Small-scale test with real learners
7. **Launch & Delivery** — Full rollout
8. **Impact Measurement** — Evaluate outcomes against business goals

---

## Technical Notes

- **Build as:** Single React app (JSX) or multi-page HTML
- **CSS:** Tailwind utilities or a simple CSS file using the tokens above
- **Data:** All hardcoded mock data. No backend.
- **Navigation:** Client-side click-through flow (forward/back) or tab-based
- **Charts:** Recharts or Chart.js for the confidence trend line. Single line chart + threshold line.
- **Target viewport:** Desktop, ~1440px wide
- **Key interactions to make functional:** Confidence slider, diagnostic prompt expand/respond, escalation modal. Everything else can be static.

---

## Success Criteria

Someone watching a demo of this prototype should think:

1. *"I can see exactly what's wrong and why"* — clarity over complexity
2. *"The system told me to look here"* — the alert trigger mechanic works
3. *"Those diagnostic questions are smart"* — the tool thinks, not just tracks
4. *"I took action in 2 minutes, not 2 meetings"* — speed to resolution

**The story this flow tells: problem surfaced → understood → acted on. In one sitting.**
