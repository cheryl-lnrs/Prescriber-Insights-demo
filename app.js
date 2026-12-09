const observations = [
  {
    id: "OBS-1048",
    priority: "High",
    name: "Jordan Mitchell, MD",
    npi: "Provider ID · SAMPLE-1048",
    type: "Volume variance",
    title: "Prescription volume above baseline",
    variance: "+78%",
    detail: "142 scripts · 90-day baseline: 80",
    detected: "8:14 AM",
    status: "New",
    assigned: "Me",
    specialty: "Family medicine",
    states: "3 states",
    profile: "Active · 11 years",
    evidence: "Prescription volume was 78% above this prescriber’s 90-day baseline. The signal exceeded the configured 50% review threshold.",
    comparison: "Compared with this prescriber’s trailing 90-day daily average. Peer-group comparison is not part of this signal.",
    trend: [34, 30, 32, 35, 29, 34, 33, 35, 32, 36, 34, 70, 65, 78],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1048-PEER",
    priority: "Medium",
    name: "Jordan Mitchell, MD",
    npi: "Provider ID · SAMPLE-1048",
    type: "Peer variance",
    title: "Antibiotic prescribing above peers",
    variance: "+34%",
    detail: "Peer median: 14% · observed: 19%",
    detected: "8:14 AM",
    status: "New",
    assigned: "Me",
    specialty: "Family medicine",
    states: "3 states",
    profile: "Active · 11 years",
    evidence: "Antibiotic prescription rate was 34% above the matched peer-group median for the same specialty and region.",
    comparison: "Matched to family medicine prescribers in the same region over the same reporting period.",
    trend: [17, 18, 19, 17, 20, 19, 21, 20, 22, 21, 20, 25, 30, 34],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1042",
    priority: "High",
    name: "Avery Bennett, DO",
    npi: "Provider ID · SAMPLE-1042",
    type: "Peer variance",
    title: "Opioid prescribing above peer group",
    variance: "+64%",
    detail: "Peer median: 24 · observed: 39",
    detected: "8:02 AM",
    status: "New",
    assigned: "Unassigned",
    specialty: "Internal medicine",
    states: "2 states",
    profile: "Active · 8 years",
    evidence: "Opioid prescription rate was 64% above the matched peer-group median for the same specialty and region.",
    comparison: "Matched to internal medicine prescribers in the same region over the same reporting period.",
    trend: [25, 30, 27, 35, 32, 35, 41, 38, 42, 43, 40, 56, 59, 64],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1042-VOLUME",
    priority: "Medium",
    name: "Avery Bennett, DO",
    npi: "Provider ID · SAMPLE-1042",
    type: "Volume variance",
    title: "Prescription volume above baseline",
    variance: "+33%",
    detail: "104 scripts · 90-day baseline: 78",
    detected: "8:02 AM",
    status: "New",
    assigned: "Unassigned",
    specialty: "Internal medicine",
    states: "2 states",
    profile: "Active · 8 years",
    evidence: "Daily script volume was 33% above the prescriber’s 90-day baseline and crossed the configured review threshold.",
    comparison: "Compared with the prescriber’s trailing 90-day daily average.",
    trend: [28, 29, 27, 30, 31, 29, 32, 31, 30, 32, 34, 39, 36, 33],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1036",
    priority: "High",
    name: "Taylor Reed, MD",
    npi: "Provider ID · SAMPLE-1036",
    type: "Volume variance",
    title: "Daily volume increased sharply",
    variance: "+58%",
    detail: "96 scripts · 90-day baseline: 61",
    detected: "7:48 AM",
    status: "In research",
    assigned: "Me",
    specialty: "Cardiology",
    states: "1 state",
    profile: "Active · 14 years",
    evidence: "Daily script volume is 58% above the trailing 90-day baseline and crossed the configured review threshold.",
    comparison: "Compared with the prescriber’s daily average. No patient-level data is included in this mock.",
    trend: [28, 30, 29, 31, 33, 28, 30, 31, 32, 30, 33, 49, 56, 58],
    reason: "Insufficient information",
    notes: "Checking for a location or schedule change.",
    history: "Previously reviewed · 2 notes"
  },
  {
    id: "OBS-1036-PEER",
    priority: "Medium",
    name: "Taylor Reed, MD",
    npi: "Provider ID · SAMPLE-1036",
    type: "Peer variance",
    title: "Prescription mix differs from peers",
    variance: "+31%",
    detail: "Peer median: 16% · observed: 21%",
    detected: "7:48 AM",
    status: "New",
    assigned: "Me",
    specialty: "Cardiology",
    states: "1 state",
    profile: "Active · 14 years",
    evidence: "Prescription mix was 31% above the matched peer-group median for the same specialty and region.",
    comparison: "Matched to cardiology prescribers in the same region over the same reporting period.",
    trend: [16, 15, 17, 18, 16, 18, 19, 18, 19, 20, 18, 24, 28, 31],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1029",
    priority: "High",
    name: "Morgan Ellis, NP",
    npi: "Provider ID · SAMPLE-1029",
    type: "Peer variance",
    title: "Controlled-substance mix differs",
    variance: "+51%",
    detail: "Peer median: 18% · observed: 27%",
    detected: "7:25 AM",
    status: "Escalated",
    assigned: "Me",
    specialty: "Nurse practitioner",
    states: "2 states",
    profile: "Active · 6 years",
    evidence: "Controlled-substance share was 51% above the peer-group median for the matched specialty and region.",
    comparison: "Peer group is based on specialty, geography, and the same 30-day observation window.",
    trend: [40, 43, 42, 44, 46, 45, 48, 47, 49, 50, 47, 53, 56, 51],
    reason: "Confirmed concern",
    notes: "Escalated for compliance lead review.",
    history: "Escalated today · Follow-up requested"
  },
  {
    id: "OBS-1023",
    priority: "Medium",
    name: "Casey Brooks, MD",
    npi: "Provider ID · SAMPLE-1023",
    type: "Volume variance",
    title: "Volume above recent pattern",
    variance: "+43%",
    detail: "74 scripts · 90-day baseline: 52",
    detected: "7:10 AM",
    status: "New",
    assigned: "Unassigned",
    specialty: "Pediatrics",
    states: "1 state",
    profile: "Active · 9 years",
    evidence: "Daily script volume is 43% above the prescriber’s 90-day baseline. This signal is below the high-priority threshold.",
    comparison: "Compared with the prescriber’s trailing 90-day daily average.",
    trend: [20, 24, 21, 22, 25, 23, 24, 26, 22, 25, 28, 35, 39, 43],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1018",
    priority: "Medium",
    name: "Riley Carter, DO",
    npi: "Provider ID · SAMPLE-1018",
    type: "Peer variance",
    title: "New-patient share above peers",
    variance: "+36%",
    detail: "Peer median: 11% · observed: 15%",
    detected: "6:54 AM",
    status: "In research",
    assigned: "Me",
    specialty: "Family medicine",
    states: "2 states",
    profile: "Active · 12 years",
    evidence: "New-patient share is 36% above the matched peer-group median for this specialty and region.",
    comparison: "Peer group is based on specialty and geography. A baseline profile metric alone does not create an observation.",
    trend: [15, 16, 17, 18, 19, 17, 20, 21, 20, 22, 23, 29, 34, 36],
    reason: "Expected activity",
    notes: "Reviewing recent practice expansion.",
    history: "In research · 1 note"
  },
  {
    id: "OBS-1018-VOLUME",
    priority: "Medium",
    name: "Riley Carter, DO",
    npi: "Provider ID · SAMPLE-1018",
    type: "Volume variance",
    title: "Prescription volume above baseline",
    variance: "+27%",
    detail: "71 scripts · 90-day baseline: 56",
    detected: "6:54 AM",
    status: "New",
    assigned: "Me",
    specialty: "Family medicine",
    states: "2 states",
    profile: "Active · 12 years",
    evidence: "Daily script volume was 27% above the prescriber’s 90-day baseline and crossed the configured review threshold.",
    comparison: "Compared with the prescriber’s trailing 90-day daily average.",
    trend: [22, 21, 23, 24, 22, 24, 23, 25, 26, 24, 25, 29, 31, 27],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1012",
    priority: "Medium",
    name: "Quinn Parker, MD",
    npi: "Provider ID · SAMPLE-1012",
    type: "Volume variance",
    title: "Volume increased over two weeks",
    variance: "+32%",
    detail: "68 scripts · 90-day baseline: 52",
    detected: "6:40 AM",
    status: "New",
    assigned: "Unassigned",
    specialty: "Neurology",
    states: "1 state",
    profile: "Active · 17 years",
    evidence: "Volume has increased over two weeks and is 32% above the 90-day baseline. The signal is included for review based on the configured trend rule.",
    comparison: "Compared with the prescriber’s 90-day daily average.",
    trend: [22, 23, 24, 23, 25, 25, 26, 26, 28, 29, 29, 31, 34, 32],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1007",
    priority: "Medium",
    name: "Drew Foster, NP",
    npi: "Provider ID · SAMPLE-1007",
    type: "Peer variance",
    title: "Antibiotic prescribing above peers",
    variance: "+29%",
    detail: "Peer median: 14% · observed: 18%",
    detected: "6:18 AM",
    status: "New",
    assigned: "Unassigned",
    specialty: "Family medicine",
    states: "1 state",
    profile: "Active · 5 years",
    evidence: "Antibiotic prescription rate is 29% above the matched peer-group median over the same reporting period.",
    comparison: "Matched by specialty, geography, and reporting period.",
    trend: [16, 18, 19, 18, 20, 19, 21, 20, 22, 21, 23, 27, 30, 29],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-1001",
    priority: "Low",
    name: "Skyler Hayes, MD",
    npi: "Provider ID · SAMPLE-1001",
    type: "Volume variance",
    title: "Minor change in daily volume",
    variance: "+21%",
    detail: "58 scripts · 90-day baseline: 48",
    detected: "Yesterday",
    status: "New",
    assigned: "Unassigned",
    specialty: "Dermatology",
    states: "2 states",
    profile: "Active · 7 years",
    evidence: "Daily volume is 21% above the 90-day baseline. This lower-priority signal is included for awareness.",
    comparison: "Compared with the prescriber’s 90-day daily average.",
    trend: [18, 19, 17, 20, 19, 21, 20, 22, 21, 20, 21, 23, 22, 21],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-0994",
    priority: "Low",
    name: "Harper Lane, DO",
    npi: "Provider ID · SAMPLE-0994",
    type: "Peer variance",
    title: "Regional mix differs from peers",
    variance: "+18%",
    detail: "Peer median: 9% · observed: 11%",
    detected: "Yesterday",
    status: "New",
    assigned: "Unassigned",
    specialty: "Internal medicine",
    states: "3 states",
    profile: "Active · 10 years",
    evidence: "Regional prescription mix differs by 18% from the matched peer group and remains below the high-priority threshold.",
    comparison: "Matched by specialty, region, and time period.",
    trend: [12, 14, 13, 14, 13, 15, 14, 16, 15, 14, 16, 17, 18, 18],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-0988",
    priority: "Low",
    name: "Emerson Cole, MD",
    npi: "Provider ID · SAMPLE-0988",
    type: "Volume variance",
    title: "Gradual increase in volume",
    variance: "+16%",
    detail: "55 scripts · 90-day baseline: 47",
    detected: "Yesterday",
    status: "New",
    assigned: "Unassigned",
    specialty: "Orthopedics",
    states: "1 state",
    profile: "Active · 15 years",
    evidence: "Daily volume has gradually increased and is 16% above the 90-day baseline.",
    comparison: "Compared with the prescriber’s 90-day daily average.",
    trend: [12, 13, 15, 14, 16, 15, 16, 17, 16, 17, 18, 18, 17, 16],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  },
  {
    id: "OBS-0982",
    priority: "Low",
    name: "Finley James, NP",
    npi: "Provider ID · SAMPLE-0982",
    type: "Peer variance",
    title: "Specialty mix differs slightly",
    variance: "+12%",
    detail: "Peer median: 12% · observed: 13%",
    detected: "Yesterday",
    status: "New",
    assigned: "Unassigned",
    specialty: "Family medicine",
    states: "1 state",
    profile: "Active · 4 years",
    evidence: "A small difference from the matched peer-group specialty mix was detected.",
    comparison: "Matched by specialty, region, and time period.",
    trend: [10, 11, 12, 13, 12, 13, 14, 12, 13, 12, 14, 13, 12, 12],
    reason: "",
    notes: "",
    history: "No prior dispositions"
  }
];

const state = {
  selectedId: "OBS-1048",
  viewMode: "prescriber",
  selectedVarianceType: null,
  varianceProviderId: null,
  statusFilter: "open",
  priorityFilter: "all",
  page: 0,
  search: "",
  assignedToMe: false,
  completedToday: 8,
  toastTimer: null,
  previousFocus: null
};

const queueRows = document.querySelector("#queue-rows");
const detailPanel = document.querySelector("#detail-panel");
const modal = document.querySelector("#disposition-modal");
const statusFilter = document.querySelector("#status-filter");
const priorityFilter = document.querySelector("#priority-filter");
const searchInput = document.querySelector("#search-input");
const assignedFilter = document.querySelector("#assigned-filter");
const form = document.querySelector("#disposition-form");
const dispositionStatus = document.querySelector("#disposition-status");
const dispositionReason = document.querySelector("#disposition-reason");
const dispositionNotes = document.querySelector("#disposition-notes");
const reasonField = document.querySelector("#reason-field");
const reasonHelp = document.querySelector("#reason-help");
const notesRequirement = document.querySelector("#notes-requirement");
const notesHelp = document.querySelector("#notes-help");
const formError = document.querySelector("#form-error");
const toastRegion = document.querySelector("#toast-region");
const varianceRows = document.querySelector("#variance-rows");
const varianceDetailPanel = document.querySelector("#variance-detail-panel");

function openItems() {
  return observations.filter((item) => item.status !== "Resolved");
}

function getVisibleItems() {
  return observations.filter((item) => {
    const matchesStatus = state.statusFilter === "open"
      ? item.status !== "Resolved"
      : state.statusFilter === "all" || item.status === state.statusFilter;
    const matchesPriority = state.priorityFilter === "all" || item.priority === state.priorityFilter;
    const matchesSearch = `${item.name} ${item.npi} ${item.title} ${item.type}`.toLowerCase().includes(state.search);
    const matchesAssignee = !state.assignedToMe || item.assigned === "Me";
    return matchesStatus && matchesPriority && matchesSearch && matchesAssignee;
  });
}

function statusClass(status) {
  return {
    "New": "status-new",
    "In research": "status-researching",
    "Escalated": "status-escalated",
    "Resolved": "status-resolved"
  }[status] || "status-new";
}

function renderRows() {
  const items = getVisibleItems();
  const pageCount = Math.max(1, Math.ceil(items.length / 8));
  state.page = Math.min(state.page, pageCount - 1);
  const selectedIndex = items.findIndex((item) => item.id === state.selectedId);
  if (selectedIndex < 0) {
    state.selectedId = items[state.page * 8]?.id || null;
  } else if (selectedIndex < state.page * 8 || selectedIndex >= (state.page + 1) * 8) {
    state.page = Math.floor(selectedIndex / 8);
  }
  const start = state.page * 8;
  const visibleItems = items.slice(start, start + 8);

  queueRows.innerHTML = visibleItems.map((item) => `
    <tr class="${item.id === state.selectedId ? "is-selected" : ""}" data-observation-id="${item.id}" tabindex="0" aria-selected="${item.id === state.selectedId}">
      <td class="priority-cell"><span class="priority-badge priority-${item.priority.toLowerCase()}">${item.priority}</span></td>
      <td><span class="prescriber-name">${item.name}</span><span class="prescriber-npi">${item.npi}</span></td>
      <td><span class="observation-title">${item.title}</span><span class="observation-type">${item.type}</span></td>
      <td><span class="variance-value">${item.variance}</span><span class="detected-time">${item.detail.split(" · ")[0]}</span></td>
      <td><span class="status-badge ${statusClass(item.status)}">${item.status}</span></td>
    </tr>
  `).join("");

  const count = items.length;
  document.querySelector("#empty-state").hidden = count > 0;
  document.querySelector(".queue-table").hidden = count === 0;
  document.querySelector("#results-count").textContent = `${count} ${state.statusFilter === "open" ? "open " : ""}${count === 1 ? "observation" : "observations"}`;
  document.querySelector("#total-items").textContent = String(count);
  document.querySelector("#visible-range").textContent = count === 0 ? "0" : `${start + 1}–${Math.min(start + visibleItems.length, count)}`;
  document.querySelector("#nav-count").textContent = String(openItems().length);
  document.querySelector("#page-indicator").textContent = `${state.page + 1} of ${pageCount}`;
  document.querySelector("#previous-page").disabled = state.page === 0;
  document.querySelector("#next-page").disabled = state.page >= pageCount - 1;
  renderVarianceCategories();
  if (state.viewMode === "variance") {
    renderVarianceView();
  } else {
    renderDetail();
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function chartMarkup(values) {
  const width = 300;
  const height = 72;
  const min = Math.min(...values) - 5;
  const max = Math.max(...values) + 5;
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * width;
    const y = height - ((value - min) / (max - min)) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const baselineY = height - ((35 - min) / (max - min)) * height;
  const [lastX, lastY] = points.split(" ").at(-1).split(",");

  return `
    <svg class="evidence-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Illustrative trend showing recent prescription volume rising above the baseline">
      <path class="chart-grid" d="M0 18H${width}M0 54H${width}" />
      <path class="chart-baseline" d="M0 ${baselineY.toFixed(1)}H${width}" />
      <polyline class="chart-observed" points="${points}" />
      <circle class="chart-dot" cx="${lastX}" cy="${lastY}" r="4" />
    </svg>
  `;
}

function renderDetail() {
  const activePanel = state.viewMode === "variance" ? varianceDetailPanel : detailPanel;
  const item = observations.find((observation) => observation.id === state.selectedId);
  if (!item) {
    activePanel.innerHTML = `
      <div class="empty-state">
        <strong>Select an observation</strong>
        <span>Choose an item from the queue to review its evidence.</span>
      </div>
    `;
    return;
  }

  const relatedObservations = state.viewMode === "variance"
    ? observations.filter((observation) => observation.npi === item.npi)
    : [];
  const relatedSignals = relatedObservations.length > 1
    ? `
      <section class="related-signals" aria-label="All variance observations for ${item.name}">
        <h3>All variance observations for this prescriber</h3>
        <p>Each signal has its own disposition.</p>
        <div class="related-signal-list">
          ${relatedObservations.map((observation) => `
            <button class="related-signal ${observation.id === item.id ? "is-selected" : ""}" type="button" data-select-observation-id="${observation.id}" aria-pressed="${observation.id === item.id}">
              <span><strong>${observation.type}</strong><small>${observation.title} · ${observation.variance}</small></span>
              <span class="status-badge ${statusClass(observation.status)}">${observation.status}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `
    : "";
  const priorDisposition = item.reason
    ? `<div class="metric-row"><span>Last recorded reason</span><strong>${item.reason}</strong></div>`
    : "";
  const notesSummary = item.notes
    ? `<p class="detail-notes">${escapeHtml(item.notes)}</p>`
    : "";

  activePanel.innerHTML = `
    ${relatedSignals}
    <div class="detail-header">
      <div class="detail-header-top">
        <div>
          <h2 class="detail-title">${item.title}</h2>
          <p class="detail-prescriber">${item.name} · ${item.npi}</p>
        </div>
        <span class="priority-badge priority-${item.priority.toLowerCase()}">${item.priority}</span>
      </div>
      <div class="detail-meta">
        <span class="status-badge ${statusClass(item.status)}">${item.status}</span>
        <span class="status-badge status-new">${item.id}</span>
      </div>
    </div>
    <section class="detail-section" aria-labelledby="what-happened">
      <h3 id="what-happened">What happened</h3>
      <div class="finding-callout">
        <strong>${item.variance} above ${item.type === "Peer variance" ? "peer median" : "90-day baseline"}</strong>
        <span>${item.detail}. Detected ${item.detected}.</span>
      </div>
      ${chartMarkup(item.trend)}
      <div class="chart-labels"><span>14 days ago</span><span>Yesterday</span></div>
      <div class="metric-row"><span>Review threshold</span><strong>50% above baseline</strong></div>
    </section>
    <section class="detail-section" aria-labelledby="why-flagged">
      <h3 id="why-flagged">Why it was flagged</h3>
      <p>${item.evidence}</p>
      <div class="metric-row"><span>Comparison</span><strong>${item.type === "Peer variance" ? "Matched peers" : "90-day baseline"}</strong></div>
      <div class="metric-row"><span>Time period</span><strong>December 8, 2026</strong></div>
      <p class="comparison-note">${item.comparison}</p>
    </section>
    <section class="detail-section" aria-labelledby="prescriber-context">
      <h3 id="prescriber-context">Prescriber context</h3>
      <div class="profile-context">
        <div class="profile-metric"><span>Specialty</span><strong>${item.specialty}</strong></div>
        <div class="profile-metric"><span>Practice footprint</span><strong>${item.states}</strong></div>
        <div class="profile-metric"><span>Profile</span><strong>${item.profile}</strong></div>
        <div class="profile-metric"><span>Prior review</span><strong>${item.history}</strong></div>
      </div>
      ${priorDisposition}
      ${notesSummary}
    </section>
    <div class="detail-actions">
      <button class="button button-primary" type="button" data-action="record-outcome">Record outcome</button>
      <button class="button button-secondary" type="button" data-action="start-research" ${item.status === "In research" ? "disabled" : ""}>${item.status === "In research" ? "In research" : "Start research"}</button>
      <a class="action-link" href="#" data-action="research">View prescriber in Research <span aria-hidden="true">↗</span></a>
    </div>
  `;
}

function renderVarianceCategories() {
  const categories = [...new Set(observations.map((item) => item.type))];
  document.querySelector("#variance-categories").innerHTML = categories.map((type) => {
    const categoryItems = observations.filter((item) => item.type === type);
    const providerCount = new Set(categoryItems.map((item) => item.npi)).size;
    const openProviderCount = new Set(categoryItems.filter((item) => item.status !== "Resolved").map((item) => item.npi)).size;
    const description = type === "Volume variance"
      ? "Compared with the prescriber’s historical pattern"
      : "Compared with an appropriate peer group";
    return `
      <button class="variance-category-card ${state.selectedVarianceType === type ? "is-selected" : ""}" type="button" data-variance-category="${type}" aria-pressed="${state.selectedVarianceType === type}">
        <span class="variance-category-title">${type}</span>
        <strong class="variance-category-count">${providerCount}</strong>
        <span class="variance-category-label">${providerCount === 1 ? "prescriber" : "prescribers"}</span>
        <span class="variance-category-description">${description}</span>
        <span class="variance-category-open">${openProviderCount} with open observations</span>
      </button>
    `;
  }).join("");
}

function renderVarianceView() {
  const workArea = document.querySelector("#variance-work-area");
  if (!state.selectedVarianceType) {
    workArea.hidden = true;
    return;
  }

  const categoryItems = observations.filter((item) => item.type === state.selectedVarianceType);
  const openCategoryItems = categoryItems.filter((item) => item.status !== "Resolved");
  const providers = [...new Map(openCategoryItems.map((item) => [item.npi, item])).values()];
  const selectedProvider = providers.find((item) => item.npi === state.varianceProviderId) || providers[0];
  state.varianceProviderId = selectedProvider?.npi || null;

  document.querySelector("#variance-queue-title").textContent = state.selectedVarianceType;
  document.querySelector("#variance-queue-description").textContent = "Prescribers with this variance";
  document.querySelector("#variance-results-count").textContent = `${providers.length} ${providers.length === 1 ? "prescriber" : "prescribers"} · ${openCategoryItems.length} open ${openCategoryItems.length === 1 ? "observation" : "observations"}`;
  document.querySelector("#variance-empty-state").hidden = providers.length > 0;
  document.querySelector(".variance-table").hidden = providers.length === 0;
  varianceRows.innerHTML = providers.map((item) => `
    <tr class="${item.npi === state.varianceProviderId ? "is-selected" : ""}" data-variance-provider-id="${item.npi}" tabindex="0" aria-selected="${item.npi === state.varianceProviderId}">
      <td><span class="prescriber-name">${item.name}</span><span class="prescriber-npi">${item.npi}</span></td>
      <td><span class="variance-value">${item.variance}</span><span class="observation-title">${item.title}</span></td>
      <td><span class="priority-badge priority-${item.priority.toLowerCase()}">${item.priority}</span></td>
      <td><span class="status-badge ${statusClass(item.status)}">${item.status}</span></td>
    </tr>
  `).join("");
  workArea.hidden = false;

  if (selectedProvider) {
    const selectedCategoryObservation = openCategoryItems.find((item) => item.npi === selectedProvider.npi);
    if (!relatedObservationsContainSelection(selectedProvider.npi)) {
      state.selectedId = selectedCategoryObservation.id;
    }
  } else {
    state.selectedId = null;
  }
  renderDetail();
}

function relatedObservationsContainSelection(providerId) {
  const selected = observations.find((item) => item.id === state.selectedId);
  return selected?.npi === providerId;
}

function setView(view) {
  state.viewMode = view;
  const isVariance = view === "variance";
  document.querySelector("#prescriber-view").hidden = isVariance;
  document.querySelector("#variance-view").hidden = !isVariance;
  document.querySelector("#prescriber-tab").setAttribute("aria-selected", String(!isVariance));
  document.querySelector("#prescriber-tab").tabIndex = isVariance ? -1 : 0;
  document.querySelector("#prescriber-tab").classList.toggle("is-active", !isVariance);
  document.querySelector("#variance-tab").setAttribute("aria-selected", String(isVariance));
  document.querySelector("#variance-tab").tabIndex = isVariance ? 0 : -1;
  document.querySelector("#variance-tab").classList.toggle("is-active", isVariance);
  renderRows();
}

function renderSummary() {
  const countStatus = (status) => observations.filter((item) => item.status === status).length;
  document.querySelector("#summary-new").textContent = String(countStatus("New"));
  document.querySelector("#summary-researching").textContent = String(countStatus("In research"));
  document.querySelector("#summary-escalated").textContent = String(countStatus("Escalated"));
  document.querySelector("#summary-completed").textContent = String(state.completedToday);
  document.querySelector("#observation-count").textContent = `${observations.length} observations`;
}

function showToast(title, message) {
  window.clearTimeout(state.toastTimer);
  toastRegion.innerHTML = `
    <div class="toast">
      <span class="toast-icon" aria-hidden="true">✓</span>
      <span><strong>${title}</strong><span>${message}</span></span>
    </div>
  `;
  state.toastTimer = window.setTimeout(() => {
    toastRegion.innerHTML = "";
  }, 4200);
}

function closeDialog() {
  modal.hidden = true;
  document.body.classList.remove("dialog-open");
  if (state.previousFocus instanceof HTMLElement) {
    state.previousFocus.focus();
  }
}

function openDialog(status = "In research") {
  const item = observations.find((observation) => observation.id === state.selectedId);
  if (!item) return;

  state.previousFocus = document.activeElement;
  dispositionStatus.value = status;
  dispositionReason.value = item.reason || "";
  dispositionNotes.value = item.notes || "";
  formError.hidden = true;
  modal.hidden = false;
  document.body.classList.add("dialog-open");
  updateFormRequirements();
  document.querySelector("#disposition-status").focus();
}

function updateFormRequirements() {
  const status = dispositionStatus.value;
  const resolved = status === "Resolved";
  const escalated = status === "Escalated";
  reasonField.hidden = !resolved;
  dispositionReason.required = resolved;
  dispositionReason.disabled = !resolved;
  reasonHelp.textContent = resolved ? "Choose the outcome that best describes your review." : "Choose a reason when resolving an observation.";
  notesRequirement.textContent = escalated ? "Required for escalation" : "Optional";
  dispositionNotes.required = escalated;
  notesHelp.textContent = escalated
    ? "Add context so the compliance lead can follow up."
    : "Notes stay internal to your organization.";
}

function saveDisposition(event) {
  event.preventDefault();
  const item = observations.find((observation) => observation.id === state.selectedId);
  if (!item) return;

  const status = dispositionStatus.value;
  const reason = status === "Resolved" ? dispositionReason.value : "";
  const notes = dispositionNotes.value.trim();

  if (status === "Resolved" && !reason) {
    formError.textContent = "Choose a reason before resolving this observation.";
    formError.hidden = false;
    dispositionReason.focus();
    return;
  }
  if (status === "Resolved" && (reason === "Other" || reason === "Confirmed concern") && !notes) {
    formError.textContent = `Add a note when recording “${reason}”.`;
    formError.hidden = false;
    dispositionNotes.focus();
    return;
  }
  if (status === "Escalated" && !notes) {
    formError.textContent = "Add a note so the compliance lead knows what needs follow-up.";
    formError.hidden = false;
    dispositionNotes.focus();
    return;
  }

  const openBefore = openItems();
  const previousIndex = openBefore.findIndex((entry) => entry.id === item.id);
  const previousStatus = item.status;
  item.status = status;
  item.reason = reason;
  item.notes = notes;
  item.history = status === "Resolved"
    ? `Resolved today · ${reason}`
    : status === "Escalated"
      ? "Escalated today · Follow-up requested"
      : "In research · Updated just now";
  if (status === "Resolved" && previousStatus !== "Resolved") {
    state.completedToday += 1;
  }

  if (status === "Resolved") {
    const remaining = state.viewMode === "variance"
      ? observations.filter((entry) => entry.type === state.selectedVarianceType && entry.status !== "Resolved")
      : openItems();
    const next = state.viewMode === "variance"
      ? item.type === state.selectedVarianceType
        ? remaining.find((entry) => entry.npi !== item.npi)
        : remaining.find((entry) => entry.npi === item.npi)
      : openBefore.slice(previousIndex + 1).find((entry) => entry.status !== "Resolved") || remaining[0];
    if (next) {
      state.selectedId = next.id;
      if (state.viewMode === "variance") {
        state.varianceProviderId = next.npi;
      } else {
        state.page = Math.floor(remaining.findIndex((entry) => entry.id === next.id) / 8);
      }
    }
    if (state.viewMode === "prescriber") {
      state.statusFilter = "open";
      statusFilter.value = "open";
    }
  }

  closeDialog();
  renderSummary();
  renderRows();
  showToast("Disposition saved", "Recorded in this prototype workspace only.");
}

function clearFilters() {
  state.search = "";
  state.priorityFilter = "all";
  state.statusFilter = "open";
  state.page = 0;
  state.assignedToMe = false;
  searchInput.value = "";
  priorityFilter.value = "all";
  statusFilter.value = "open";
  assignedFilter.checked = false;
  renderRows();
}

document.addEventListener("click", (event) => {
  const row = event.target.closest("[data-observation-id]");
  if (row) {
    state.selectedId = row.dataset.observationId;
    renderRows();
    return;
  }

  const providerRow = event.target.closest("[data-variance-provider-id]");
  if (providerRow) {
    state.varianceProviderId = providerRow.dataset.varianceProviderId;
    const categoryObservation = observations.find((item) => item.npi === state.varianceProviderId && item.type === state.selectedVarianceType && item.status !== "Resolved");
    if (categoryObservation) state.selectedId = categoryObservation.id;
    renderVarianceView();
    renderVarianceCategories();
    return;
  }

  const relatedSignal = event.target.closest("[data-select-observation-id]");
  if (relatedSignal) {
    state.selectedId = relatedSignal.dataset.selectObservationId;
    renderVarianceView();
    return;
  }

  const varianceCategory = event.target.closest("[data-variance-category]");
  if (varianceCategory) {
    state.selectedVarianceType = varianceCategory.dataset.varianceCategory;
    state.varianceProviderId = null;
    state.selectedId = null;
    renderVarianceCategories();
    renderVarianceView();
    return;
  }

  const viewTab = event.target.closest("[data-view]");
  if (viewTab) {
    setView(viewTab.dataset.view);
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action) return;

  if (action === "record-outcome") openDialog("In research");
  if (action === "start-research") {
    const item = observations.find((observation) => observation.id === state.selectedId);
    if (item) {
      item.status = "In research";
      item.history = "In research · Updated just now";
      renderSummary();
      renderRows();
      showToast("Research started", "This observation is now marked In research.");
    }
  }
  if (action === "close-dialog") closeDialog();
  if (action === "research") {
    event.preventDefault();
    showToast("Research is separate", "Open the scheduled Power BI experience for deeper analysis.");
  }
  if (action === "refresh") showToast("Queue is up to date", "Showing the current sample observations.");
  if (action === "clear-filters") clearFilters();
  if (action === "clear-variance") {
    state.selectedVarianceType = null;
    state.varianceProviderId = null;
    renderVarianceCategories();
    renderVarianceView();
  }
  if (action === "previous-page" && state.page > 0) {
    state.page -= 1;
    state.selectedId = getVisibleItems()[state.page * 8]?.id || null;
    renderRows();
  }
  if (action === "next-page" && state.page < Math.ceil(getVisibleItems().length / 8) - 1) {
    state.page += 1;
    state.selectedId = getVisibleItems()[state.page * 8]?.id || null;
    renderRows();
  }
});

document.addEventListener("keydown", (event) => {
  const row = event.target.closest?.("[data-observation-id]");
  if (row && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    state.selectedId = row.dataset.observationId;
    renderRows();
  }
  const providerRow = event.target.closest?.("[data-variance-provider-id]");
  if (providerRow && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    state.varianceProviderId = providerRow.dataset.varianceProviderId;
    const categoryObservation = observations.find((item) => item.npi === state.varianceProviderId && item.type === state.selectedVarianceType && item.status !== "Resolved");
    if (categoryObservation) state.selectedId = categoryObservation.id;
    renderVarianceView();
    renderVarianceCategories();
  }
  if (event.target.matches?.('[role="tab"]') && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const target = event.key === "ArrowRight" || event.key === "End" ? "variance" : "prescriber";
    setView(target);
    document.querySelector(target === "variance" ? "#variance-tab" : "#prescriber-tab").focus();
  }
  if (event.key === "Escape" && !modal.hidden) closeDialog();
  if (event.key === "Tab" && !modal.hidden) {
    const focusable = [...modal.querySelectorAll("button:not(:disabled), select:not(:disabled), textarea:not(:disabled)")];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.querySelectorAll("[data-summary-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    state.statusFilter = button.dataset.summaryFilter;
    state.page = 0;
    statusFilter.value = state.statusFilter;
    renderRows();
  });
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value.trim().toLowerCase();
  state.page = 0;
  renderRows();
});

priorityFilter.addEventListener("change", () => {
  state.priorityFilter = priorityFilter.value;
  state.page = 0;
  renderRows();
});

statusFilter.addEventListener("change", () => {
  state.statusFilter = statusFilter.value;
  state.page = 0;
  renderRows();
});

assignedFilter.addEventListener("change", () => {
  state.assignedToMe = assignedFilter.checked;
  state.page = 0;
  renderRows();
});

dispositionStatus.addEventListener("change", updateFormRequirements);
form.addEventListener("submit", saveDisposition);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeDialog();
});

renderSummary();
renderRows();
