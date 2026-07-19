# Arto — Product Analysis and Build Rationale

**BLUF:** Arto should be Ausper's customer-facing ATO/RMF Readiness Accelerator. It is the one product idea on Ausper's list that sits at the intersection of (1) work Ausper already gets paid for, (2) a painful, universal federal problem, and (3) reusable IP that compounds. This document explains the decision, what was built in the MVP, and what comes next. The name works in Ausper's favor: **Arto** reads as "ATO" — the Authority to Operate — which is exactly the outcome the product accelerates.

---

## 1. The decision: which product to build first

Ausper's internal priority list names seven candidate applications. Scored against the six criteria Ausper uses to prioritize work (revenue protection, legal/financial risk, contract readiness, client credibility, automation value, long-term company value):

| Candidate | Customer-facing? | Uses Ausper's specialty? | Reusable IP? | Verdict |
| --- | --- | --- | --- | --- |
| Recruiting Operations Platform | No — internal | Partially | Internal only | Build internally, not as Arto |
| Sales & Capture CRM | No — internal | No | Commodity space | Buy, don't build |
| Rate & Margin Calculator | No — internal | No | Spreadsheet-grade | Not a product |
| Proposal & Capability Generator | No — internal | Partially | Internal only | Later |
| **ATO/RMF Accelerator** | **Yes** | **Yes — core specialty** | **Yes — templates, dashboards, control content** | **Build as Arto** |
| ServiceNow Assessment Toolkit | Yes | Yes | Yes | Strong second — see §6 |
| Partner Tech Commercialization Tracker | No — internal | Partially | Internal only | Later |

The recruiting platform is Ausper's internal Priority 1 and still should be — but it is back-office tooling, not the customer-facing product this effort calls for. Of the two customer-facing candidates, the ATO/RMF Accelerator wins because:

1. **It monetizes work Ausper already does.** ATO package development, control mapping, implementation statements, evidence strategy, POA&M management, and continuous monitoring are already listed Ausper services. Arto turns billable-hours knowledge into a repeatable asset that raises margins on every engagement.
2. **The pain is universal and recurring.** Every federal system needs an ATO; every ATO needs continuous monitoring; every assessment produces POA&Ms. This is not a one-time sale — it is the operating rhythm of federal IT.
3. **It differentiates Ausper from staffing.** A staffing company sends resumes. A mission technology company shows up to a client meeting with a live readiness dashboard. Arto is the demo that repositions the conversation.
4. **It compounds into the platform strategy.** Arto's data model (systems → controls → evidence → POA&Ms) is the same model an eventual ServiceNow-native offering, a compliance-automation practice, and an assessment toolkit all share. Building it once, well, feeds Stage 3 ("Productized Mission Technology Company").
5. **The consulting-led sales motion is already in place.** Arto does not need a cold SaaS go-to-market. It rides along on ATO/RMF consulting engagements as the delivery vehicle, then converts to a subscription at engagement end.

## 2. Who Arto is for

- **Federal system owners and ISSOs/ISSMs** who need to see, at any moment, how far their system is from authorization and what is blocking it.
- **Agency CISO and AO staff** who need portfolio-level readiness truth instead of email-thread status.
- **Prime contractors** delivering systems that must reach ATO before payment milestones.
- **Ausper's own delivery teams**, who use Arto on engagements — every engagement makes the product better.

## 3. What the MVP does (built in this pass)

The MVP is a self-contained web application (React + TypeScript + Vite, zero backend required) seeded with clearly-labeled demonstration data. It is deployable as a static site for demos and pilots, and structured so a real API can replace the demo data layer without UI changes.

- **Readiness Dashboard** — a single authorization-readiness score per system, control-implementation status by NIST 800-53 family, a POA&M burndown trend, open-POA&M severity breakdown, and evidence coverage. Charts follow a validated accessible palette, include hover tooltips, and every chart has a table-view twin.
- **Systems Inventory** — the authorization boundary list: FIPS 199 categorization, authorization status, ATO dates, and per-system readiness.
- **Control Tracker** — NIST 800-53 Rev 5 controls with implementation status, ownership, implementation statements, and linked evidence; filterable by family, status, and text search.
- **Evidence Manager** — evidence artifacts with lifecycle status (requested → received → verified → expired), owners, freshness dates, and the controls each artifact satisfies.
- **POA&M Tracker** — weaknesses with severity, scheduled completion, milestones, and status, matching the fields assessors actually ask about.
- **Reports** — a print-friendly executive readiness summary (white-background print stylesheet, selectable text — per Ausper's document standards).

Deliberate MVP constraints, per Ausper's "simplest reliable MVP first" rule:

- **No backend, no accounts, no client data.** All data is demonstration data and labeled as such. This keeps the MVP shippable, keeps confidential client information out of the codebase, and avoids premature security/ATO obligations for Arto itself.
- **No claims.** The app makes no representations about certifications, SDVOSB status, UEI/CAGE, partnerships, or contract history. Company facts stay out of the product until verified through the source-of-truth process.
- **Local persistence only.** Edits persist in the browser (localStorage) so demos feel real, with a one-click reset to pristine demo data.

## 4. Brand execution

Arto follows Ausper's visual direction: near-black charcoal surfaces, white text, gold accents, restrained premium-defense typography. No blue corporate consulting look, no clutter, no cartoon tech imagery. Status colors (implemented/partial/planned, severity levels) use a colorblind-validated status palette and are always paired with text labels — color never carries meaning alone. The Reports view ships a white print-friendly rendering, mirroring Ausper's capability-statement standard.

## 5. Roadmap after MVP

**Phase 2 — pilot-ready (next):** authenticated multi-user backend; document upload for evidence with hashing and audit trail; control inheritance (common control providers); export of implementation statements into SSP-format documents; FedRAMP and ICD 503 overlay views.

**Phase 3 — productized:** continuous-monitoring ingest (scanner findings → auto-POA&M drafts); assessor collaboration workspace; multi-system portfolio dashboards for CISO/AO buyers; ServiceNow integration (Arto as the lightweight front-door, ServiceNow GRC/IRM as the system of record where the client has it).

**Phase 4 — platform:** the ServiceNow Assessment Toolkit (Priority 6) shares Arto's evidence/finding model and should be built on this codebase as a second module, not a second product.

## 6. Business model recommendation

1. **Engagement-attached (now):** Arto ships as part of every Ausper ATO/RMF engagement. It is a differentiator in proposals and makes delivery faster — margin improvement without a separate sale.
2. **Pilot license (Phase 2):** flat annual fee per system for clients who keep Arto after the engagement.
3. **Subscription (Phase 3):** per-system or per-portfolio pricing; continuous monitoring is the retention engine.

## 7. Open items requiring Nathan's decision

- Product naming confirmation ("Arto by Ausper" vs. "Ausper Arto") and whether the wolf mark appears in-product. The MVP uses a neutral geometric "A" monogram pending brand approval.
- Which live engagement (if any) pilots Arto first. No client data enters Arto until confidentiality and authorization are documented.
- Phase 2 backend hosting posture (FedRAMP-authorized cloud vs. client-side-only continues) — this decision drives Arto's own compliance obligations.

*All demonstration data in this repository is fictional. No client, contract, or company registration facts are represented.*
