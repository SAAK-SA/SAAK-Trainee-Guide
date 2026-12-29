# Content Review — SAAK Trainee Handbook (Interactive Redesign)

This document lists every piece of information in the restructured handbook
that requires **confirmation from the owning department** before it is
published to trainees. Nothing in this list is invented copy — items are
either flagged **PENDING** (no approved source in this repository) or
**DRAFT** (derived from existing site content, awaiting departmental sign-off
on wording). The redesign branch (`interactive-redesign`) **does not display
unconfirmed policies as if they were approved**; placeholder slots and the
"Pending confirmation" notes make that clear in the UI.

Owners by department:

- **HR** — working hours, attendance, dress code, leave, disciplinary flow.
- **Training Management** — training plan, supervisor responsibilities,
  evaluations, final reports, completion requirements.
- **IT** — trainee portal features, account activation, notifications.
- **Security & Safety** — PPE, factory safety, emergency flow, access
  control, incident reporting.
- **Legal / Comms** — confidentiality wording, social-media policy,
  intellectual-property, academic-report usage.

> Keep this file private — it is internal planning, not public content.

---

## CHAPTER 01 — Discover SAAK / تعرّف على ساك

| § | Topic | Status | Owner | Note |
|---|---|---|---|---|
| 1.1 | Welcome message | **DRAFT** | Comms | Current site uses a generic welcome line — needs an approved message (may include CEO or GM voice, only if explicitly confirmed). |
| 1.2 | About SAAK International | **PENDING** | Comms | Need the approved company description (industries, founding year, scale). |
| 1.3 | Vision / Mission / Values | **PENDING** | Comms | Do **not** publish any invented V/M/V. Request the officially approved statements. |
| 1.4 | Business areas & capabilities | **PENDING** | Comms | Need the approved business-area list. |
| 1.5 | Company departments | **PENDING** | HR | Org structure with approved department names. |
| 1.6 | Company locations | **PENDING** | Admin | Addresses / cities / map pins (keep only what is already public on saak.sa). |

## CHAPTER 02 — Your Training Journey / رحلتك التدريبية

| § | Topic | Status | Owner | Note |
|---|---|---|---|---|
| 2.1 | Program overview | **PENDING** | Training | Approved programme summary. |
| 2.2 | Training objectives | **PENDING** | Training | Approved learning outcomes. |
| 2.3 | Preparing for your first day | **DRAFT** | Training + HR | Draft checklist shown — needs HR confirmation on ID / documents required. |
| 2.4 | First-day procedures | **PENDING** | HR | Where to arrive, who to meet, what to bring. |
| 2.5 | Training stages | **DRAFT** | Training | Shown as a 6-step timeline — labels need confirmation. |
| 2.6 | Training plan | **PENDING** | Training | Exact weekly / monthly plan template. |
| 2.7 | Supervisor responsibilities | **PENDING** | Training | Approved list of what a supervisor commits to. |
| 2.8 | Trainee rights & responsibilities | **PENDING** | HR + Training | Rights list, responsibilities list. |
| 2.9 | Making the most of training | **DRAFT** | Training | Draft tips — awaiting Training sign-off. |

## CHAPTER 03 — Work Environment / بيئة العمل

| § | Topic | Status | Owner | Note |
|---|---|---|---|---|
| 3.1 | Working hours & breaks | **DRAFT** | HR | "Sun–Thu 9–5" shown in UI — confirm exact hours, break schedule, prayer times. |
| 3.2 | Attendance & departure | **PENDING** | HR | Attendance system, grace period, late-arrival policy. |
| 3.3 | Absence / lateness / permission | **PENDING** | HR | Approved absence request flow, approval chain, documentation. |
| 3.4 | Professional appearance & dress code | **PENDING** | HR | Required dress for office vs factory floor. |
| 3.5 | Professional conduct & work ethics | **DRAFT** | HR | Merged from existing conduct section — confirm wording. |
| 3.6 | Respect & workplace relationships | **DRAFT** | HR | Merged — confirm wording. |
| 3.7 | Professional communication | **DRAFT** | HR | Confirm. |
| 3.8 | Meetings & email etiquette | **PENDING** | Comms | Approved guidelines. |
| 3.9 | Facilities & company property | **DRAFT** | Admin + HR | Merged from existing property section — confirm. |
| 1.7 | Interactive floor plan ("Explore your workplace") | **DRAFT** | Admin + Facilities | Moved to chapter 01 as the "Explore your workplace" section. Room positions and names follow the supplied architectural plan; every room, interactive permission and route lives in `src/data/floorPlan.ts`. Three items still need confirmation before publication: (a) the authorised reception point from which routes begin (currently assumed to be the Main Reception), (b) the public/private flag on each office — private offices that trainees should NOT see as clickable are marked `interactive: false`, (c) each route itself — that it follows the authorised corridor path, not a shortcut. |
| 3.10 | Accountability & compliance | **DRAFT** | HR + Legal | Merged — confirm wording. |

## CHAPTER 04 — Security & Safety / الأمن والسلامة

| § | Topic | Status | Owner | Note |
|---|---|---|---|---|
| 4.1 | Occupational health & safety | **DRAFT** | Safety | Needs approved policy statement. |
| 4.2 | Factory safety instructions | **PENDING** | Safety | Specific instructions tied to each area / machine. |
| 4.3 | Personal protective equipment | **PENDING** | Safety | Which PPE is mandatory where. |
| 4.4 | Emergency & evacuation | **PENDING** | Safety | Exits, assembly points, alarm meanings. |
| 4.5 | Incident & hazard reporting | **PENDING** | Safety | Reporting form, who to notify, within what time. |
| 4.6 | Access control & restricted areas | **PENDING** | Security | Which areas, who can enter, badge policy. |
| 4.7 | Confidentiality & information protection | **DRAFT** | Legal + Security | Current acknowledgement wording — confirm scope. |
| 4.8 | Cybersecurity & device usage | **PENDING** | IT + Security | USB, personal devices, email, remote access. |
| 4.9 | Photography & recording | **DRAFT** | Security | Needs approved wording. |
| 4.10 | Social media & public disclosure | **DRAFT** | Legal + Comms | Needs approved wording. |
| 4.11 | Academic reports & university projects | **PENDING** | Training + Legal | What can / cannot appear in a university report. |
| 4.12 | Intellectual property | **PENDING** | Legal | IP clauses tied to trainee output. |

## CHAPTER 05 — Training Management / إدارة التدريب

| § | Topic | Status | Owner | Note |
|---|---|---|---|---|
| 5.1 | Portal overview | **PENDING** | IT | Does a trainee portal exist? URL? Confirm. |
| 5.2 | Account activation | **PENDING** | IT | Activation flow, identity verification. |
| 5.3 | Accessing the training plan | **PENDING** | IT + Training | Where / how. |
| 5.4 | Managing & submitting tasks | **PENDING** | IT | Feature exists? Deadlines? File formats? |
| 5.5 | Communication with supervisor | **PENDING** | IT + Training | In-portal messaging or email? |
| 5.6 | Notifications & updates | **PENDING** | IT | Channels (portal, email, SMS). |
| 5.7 | Periodic training reports | **PENDING** | Training | Frequency, template. |
| 5.8 | Final training report | **PENDING** | Training | Template, submission. |
| 5.9 | Performance evaluation | **PENDING** | Training | Scoring system (do not invent %). |
| 5.10 | Evaluation criteria | **PENDING** | Training | Criteria list. |
| 5.11 | Feedback & development | **PENDING** | Training | How feedback is delivered. |
| 5.12 | University requirements | **PENDING** | Training | Interface with the trainee's university. |

## CHAPTER 06 — Completion & Resources / إتمام التدريب والموارد

| § | Topic | Status | Owner | Note |
|---|---|---|---|---|
| 6.1 | Completion requirements | **PENDING** | Training | Full list (attendance %, reports, evaluation score). |
| 6.2 | Final deliverables | **PENDING** | Training | What the trainee must hand in. |
| 6.3 | Final evaluation | **PENDING** | Training | Process. |
| 6.4 | Returning company property | **PENDING** | Admin | Checklist. |
| 6.5 | Clearance procedures | **PENDING** | HR + Admin | Step-by-step. |
| 6.6 | Completion certificate | **PENDING** | HR | Who issues, criteria, delivery. |
| 6.7 | Experience feedback | **DRAFT** | Training | Existing feedback flow — confirm. |
| 6.8 | Contacts & support | **PENDING** | Multiple | Approved contacts per department — **no personal phones**. |
| 6.9 | FAQ | **DRAFT** | Multiple | Draft Q&A for the "What should I do if?" section — needs review by each owning department. |
| 6.10 | Forms & documents | **DRAFT** | Training | Links to acknowledgement form + work regulations PDF are live. Other forms pending. |
| 6.11 | Policies & regulations | **DRAFT** | HR + Legal | Work-regulations PDF link preserved; additional policies pending. |
| 6.12 | Acknowledgement & declaration | **APPROVED** | HR (existing) | Production wording and submission endpoint preserved verbatim. |

## Interactive sections (new)

| Feature | Status | Owner | Note |
|---|---|---|---|
| "What should I do if?" | **DRAFT** | Multiple | Fourteen situations listed in the brief — each answer needs confirmation by the owning department before it ships. |
| Before / During / After checklists | **STRUCTURE READY** | Training + HR | Checklist items and local-save behaviour are built in code; the exact items per checklist need confirmation. |

---

## Rules upheld in this redesign

1. No invented working hours, leave allowances, evaluation percentages,
   training durations, certificate requirements, emergency numbers,
   employee names or legal obligations.
2. No restricted facility information, sensitive project details,
   customer information or internal technical data surfaced in the
   public repository.
3. Production acknowledgement wording and submission endpoint preserved
   verbatim in the redesign.
4. External integrations (Google Apps Script form endpoint,
   `work-regulations.pdf`) preserved.
5. Blender MCP is **not** exposed to the public internet. Hero visuals
   are isolated cropped assets for preview only; final production
   renders happen on a local workstation.

## Suggested next step

Circulate this document with the owning departments and collect answers
per cell. Each "PENDING" cell translates to a single question for that
department; each "DRAFT" cell translates to a wording review. Once a
department signs off a row, we move the copy from this file into
`src/data/content/{ar,en}.json` and the chapter page starts rendering it.
