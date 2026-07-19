# Arto — ATO/RMF Readiness Accelerator

**Arto** is Ausper's customer-facing authorization readiness platform. It gives federal system owners, ISSOs, and delivery teams one mission-focused workspace to answer the question every Authorizing Official asks: *how close is this system to ATO, and what is blocking it?*

The name says it: **Arto → ATO.**

## What it does

| Module | Purpose |
| --- | --- |
| **Dashboard** | Single authorization-readiness score, control implementation by NIST SP 800-53 Rev 5 family, POA&M burndown, open items by severity, evidence coverage, and a 30-day action list |
| **Systems** | Authorization boundary inventory — FIPS 199 categorization, authorization status, target/expiration dates, per-system readiness |
| **Controls** | Control tracker with implementation statements, ownership, status workflow, and linked evidence; filter by family, status, and text |
| **Evidence** | Evidence lifecycle (requested → received → verified → expired) with freshness dates and control mappings |
| **POA&M** | Weakness register with severity, milestones, scheduled completion, and overdue flagging |
| **Reports** | Executive readiness summary with a white, print-friendly rendering (selectable text) |

## Quick start

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production build in dist/
```

No backend, no accounts, no configuration. The app ships with clearly labeled **fictional demonstration data** and persists edits to browser localStorage ("Reset demo" restores the pristine seed). The `dist/` output is a static site deployable anywhere.

## Design

- Ausper brand: near-black charcoal, white ink, gold accents — premium mission-technology look.
- Chart colors are validated for contrast and colorblind safety; every chart has a table-view twin and hover tooltips; status is never carried by color alone.
- The Reports view prints on white with selectable text, matching Ausper's document standards.

## Architecture

- React 18 + TypeScript + Vite. No runtime dependencies beyond React.
- `src/data/` — NIST 800-53 Rev 5 catalog subset and demo seed data.
- `src/state/` — single store (React context) with localStorage persistence; swap this layer for an API client without touching views.
- `src/lib/metrics.ts` — readiness scoring, family rollups, evidence coverage, POA&M analytics.
- `src/components/charts/` — dependency-free SVG/HTML charts.

## Roadmap

See [docs/ANALYSIS.md](docs/ANALYSIS.md) for the product analysis, phased roadmap (multi-user backend, SSP export, continuous-monitoring ingest, ServiceNow integration), and business-model recommendation.

---

*All demonstration data is fictional. This repository makes no representation about any real system, client, or contract.*
