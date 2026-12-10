# Prescriber Insights

A no-build, interactive prototype for the pharmacy daily-review workflow.

## Run the prototype

Open `index.html` in a browser, or serve this directory with any static HTTP server, for example:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Prototype scope

- The **Work Queue** page includes two comparable views: a prioritized queue grouped by prescriber and a variance-first review using the supplied group/classification taxonomy.
- The variance-first view starts with summary metrics and colored variance-group cards, then drills into a classification queue with search, priority, magnitude, assignment, and status context. Prescribers can appear in multiple classifications.
- The transaction date control opens a date picker. Changing it updates the displayed review period; sample observations remain illustrative and are not date-filtered.
- Selecting a prescriber opens a sliding side sheet with all of their signals and evidence. Status, reason, and notes are recorded per observation; **Save & review next variance** and **Skip** support sequential review. Provider assignment is illustrative only.
- **Research** is intentionally represented as a separate Power BI experience; the prototype does not attempt to reproduce its broader analytics dashboard or imply that workflow actions immediately refresh it.
- Queue data and dispositions exist only in browser memory and reset on reload. No backend, network-wide feedback, patient-level data, real VerifyRx transactions, or actual Power BI integration is present.
- Statuses and reason codes are first-pass examples for product review, not approved policy.

The interface follows the linked Mosaic Zeroheight guidance for the table, badges, buttons, cards, accessibility, and healthcare visual theme. The styleguide currently has no linked token sets, so visual values are taken from its published component and color guidance rather than invented token names. The React package is hosted in an authenticated enterprise registry; this static prototype avoids requiring registry credentials or a build setup.