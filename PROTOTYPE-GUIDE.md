# Hilti Confidence-Based PM Tool — Prototype Walkthrough

## Quick Start

```bash
pnpm install
pnpm dev
```

Open **http://localhost:5173** in your browser.

Use the **Back** / **Next Screen** buttons at the bottom to navigate through the demo.

---

## The Story

This prototype follows a single scenario: a confidence score drops on a project stage, triggering a chain of investigation and action between two personas.

**Maya Chen** (Project Coordinator) notices a problem and logs a confidence drop.
**David Park** (Project Lead) receives the alert, investigates, and escalates.

---

## Screen-by-Screen Flow

### Screen 1 — Confidence Update *(Maya's view)*

Maya is on Stage 4: Design & Development. She realizes the SME (subject-matter expert) is unavailable and the timeline is at risk.

- **Drag the slider** from 78% down to ~63% — watch the score and color change in real time
- **Type a reason** in the "What changed?" box (e.g., *"SME unavailable for 2 weeks, blocking content review"*)
- Click **Update Confidence** — a toast confirms the update was logged

> Click **Next Screen** to continue.

### Screen 2 — Transition

A brief narrative bridge explains that Maya's update has triggered an alert for David, the Project Lead.

> The screen auto-advances after 5 seconds, or click **Skip** to continue immediately.

### Screen 3 — Lead Home *(David's view)*

David's morning dashboard. He manages multiple projects and needs to quickly spot what requires attention.

- **Action Items** at the top — the first item (highlighted in yellow) shows the confidence drop Maya just logged
- **My Projects** table — "Sales Onboarding Program Redesign" is now flagged yellow and sorted to the top
- Click **View Project** on the action item, or click the project row, to drill in

### Screen 4 — Project Dashboard

The single-project view for "Sales Onboarding Program Redesign."

- **Alert banner** (yellow, below the header) — shows the confidence drop with Maya's note
- **Stage Pipeline** — Stage 4 pulses yellow, indicating the problem area
- **Confidence Trend** chart — shows the 30-day trajectory with a threshold line at 70%
- Click the **alert banner** or **Stage 4** in the pipeline to drill into the stage

### Screen 5 — Stage Detail

The drill-down into Stage 4: Design & Development.

- **What Changed** card — displays Maya's note as a quoted callout
- **Diagnostic Check** — expandable prompts that help David systematically assess the risk (click checkboxes and expand to add notes)
- **Task Breakdown** — current status of all tasks in this stage
- **Action buttons** (top-right of header):
  - *Add Risk Note* — placeholder for future functionality
  - *Adjust Timeline* — placeholder for future functionality
  - **Escalate to Sponsor** — click this to open the escalation modal

#### Escalation Modal

- Pre-filled with the recommended action and recipient (Sarah Martinez, VP)
- Click **Send Escalation** — the modal closes, and you're returned to the Project Dashboard
- Notice the risk flag now shows an **"Action taken"** badge

---

## Key Concepts Demonstrated

| Concept | Where to See It |
|---|---|
| Real-time confidence scoring with color thresholds | Screen 1 (slider) |
| Automated alert routing between roles | Screens 2 → 3 |
| Multi-project triage dashboard | Screen 3 |
| Drill-down investigation flow | Screens 4 → 5 |
| Structured diagnostic prompts | Screen 5 |
| Escalation workflow with audit trail | Screen 5 (modal) |
| State persistence across screens | Confidence value and notes carry through all views |

---

## Tips

- **Try different confidence values** — drag the slider to different levels to see green (80+), yellow (70–79), and red (<70) states
- **Write a detailed note** on Screen 1 — it appears in the alert banner (Screen 4) and the "What Changed" card (Screen 5)
- **Expand the diagnostic prompts** on Screen 5 — these represent the structured investigation framework
- To **restart the demo**, refresh the browser
