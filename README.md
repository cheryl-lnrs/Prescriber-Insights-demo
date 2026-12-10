# Prescriber Insights

A no-build, interactive prototype for the pharmacy daily-review workflow.

## Run the prototype

Open `index.html` in a browser, or serve this directory with any static HTTP server, for example:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Prototype scope

- The **Daily review** page includes two comparable views: a prioritized queue grouped by observation and a variance-first view using the supplied group/classification taxonomy.
- In the variance-first view, each classification shows a unique-prescriber count. Prescribers can appear in multiple classifications; selecting a prescriber opens a side sheet with each signal, and each keeps its own status, reason, and notes.
- **Research** is intentionally represented as a separate Power BI experience; the prototype does not attempt to reproduce its broader analytics dashboard or imply that workflow actions immediately refresh it.
- Queue data and dispositions exist only in browser memory and reset on reload. No backend, network-wide feedback, patient-level data, real VerifyRx transactions, or actual Power BI integration is present.
- Statuses and reason codes are first-pass examples for product review, not approved policy.

The interface follows the linked Mosaic Zeroheight guidance for the table, badges, buttons, cards, accessibility, and healthcare visual theme. The styleguide currently has no linked token sets, so visual values are taken from its published component and color guidance rather than invented token names. The React package is hosted in an authenticated enterprise registry; this static prototype avoids requiring registry credentials or a build setup.