const varianceClassifications = [
  {
    group: "Prescribing Patterns",
    label: "Unusual Drug Category Activity",
    shortTitle: "Medication categories differ from pattern",
    detail: "Recent medication categories differ from historical mix.",
    description: "The prescriber's recent medication categories differ significantly from their historical prescribing patterns."
  },
  {
    group: "Controlled Substance Activity",
    label: "Increased Controlled Substance Activity",
    shortTitle: "Controlled substance activity increased",
    detail: "Increase compared with the prescriber's previous activity.",
    description: "Controlled substance prescribing has increased compared with the prescriber's previous activity."
  },
  {
    group: "Geographic Activity",
    label: "Out-of-State Prescription Activity",
    shortTitle: "Out-of-state fills detected",
    detail: "Unusual share of prescriptions filled outside the primary practice state.",
    description: "An unusual proportion of prescriptions were filled outside the prescriber's primary practice state."
  },
  {
    group: "Geographic Activity",
    label: "Distant Pharmacy Activity",
    shortTitle: "Distant pharmacy fills detected",
    detail: "Pharmacies more than 200 miles from the primary practice location.",
    description: "Prescriptions are being filled more than 200 miles from the prescriber's primary practice location."
  },
  {
    group: "Pharmacy Utilization",
    label: "Change in Pharmacy Utilization",
    shortTitle: "Pharmacy-chain distribution changed",
    detail: "Distribution of prescriptions across pharmacy chains changed.",
    description: "The distribution of prescriptions across pharmacy chains has changed."
  },
  {
    group: "Provider Credentials & History",
    label: "Provider Status Concern",
    shortTitle: "Provider status flagged",
    detail: "Recorded provider status requires verification.",
    variance: "Review",
    description: "The provider's recorded status may require additional verification."
  },
  {
    group: "Provider Credentials & History",
    label: "Prior Sanction Identified",
    shortTitle: "Prior sanction in record",
    detail: "Historical sanction identified in the provider's record.",
    variance: "Record found",
    description: "A historical sanction was identified in the provider's record."
  },
  {
    group: "Practice & Claims Activity",
    label: "Unusual Diagnosis Patterns",
    shortTitle: "Diagnosis patterns changed",
    detail: "Recent diagnosis categories differ from historical activity.",
    description: "Recent diagnosis categories differ from the prescriber's historical activity."
  },
  {
    group: "Practice & Claims Activity",
    label: "Change in Procedure Mix",
    shortTitle: "Procedure mix changed",
    detail: "Medical procedure distribution changed from its established pattern.",
    description: "The distribution of medical procedures has changed from the prescriber's established pattern."
  }
];

const classificationByObservationId = {
  "OBS-1048": "Unusual Drug Category Activity",
  "OBS-1048-PEER": "Increased Controlled Substance Activity",
  "OBS-1042": "Increased Controlled Substance Activity",
  "OBS-1042-VOLUME": "Distant Pharmacy Activity",
  "OBS-1036": "Unusual Diagnosis Patterns",
  "OBS-1036-PEER": "Change in Procedure Mix",
  "OBS-1029": "Prior Sanction Identified",
  "OBS-1023": "Out-of-State Prescription Activity",
  "OBS-1018": "Provider Status Concern",
  "OBS-1018-VOLUME": "Change in Pharmacy Utilization",
  "OBS-1012": "Unusual Drug Category Activity",
  "OBS-1007": "Increased Controlled Substance Activity",
  "OBS-1001": "Distant Pharmacy Activity",
  "OBS-0994": "Out-of-State Prescription Activity",
  "OBS-0988": "Change in Pharmacy Utilization",
  "OBS-0982": "Change in Procedure Mix"
};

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

observations.forEach((observation) => {
  const classification = varianceClassifications.find((item) => item.label === classificationByObservationId[observation.id]);
  if (!classification) {
    throw new Error(`Missing variance classification for ${observation.id}`);
  }
  observation.type = classification.label;
  observation.group = classification.group;
  observation.title = classification.shortTitle;
  observation.detail = classification.detail;
  observation.classificationDescription = classification.description;
  if (classification.variance) observation.variance = classification.variance;
});

const state = {
  selectedId: "OBS-1048",
  viewMode: "prescriber",
  selectedVarianceGroup: null,
  selectedVarianceType: null,
  varianceProviderId: null,
  varianceObservationId: null,
  varianceSearch: "",
  transactionStartDate: "2026-12-09",
  transactionEndDate: "2026-12-09",
  pendingTransactionStartDate: "2026-12-09",
  pendingTransactionEndDate: "2026-12-09",
  calendarMonth: new Date(2026, 11, 1),
  calendarMode: "days",
  selectingRangeEnd: false,
  statusFilter: "open",
  priorityFilter: "all",
  page: 0,
  search: "",
  assignedToMe: false,
  completedToday: 8,
  assignmentOtherOpen: false,
  toastTimer: null,
  previousFocus: null,
  variancePreviousFocus: null,
  varianceSheetTimer: null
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

function formatTransactionDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(year, month - 1, day));
}

function dateToIso(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseIsoDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatTransactionPeriod(startValue, endValue) {
  if (!endValue || startValue === endValue) return formatTransactionDate(startValue);
  const start = parseIsoDate(startValue);
  const end = parseIsoDate(endValue);
  const sameMonth = start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth();
  const sameYear = start.getFullYear() === end.getFullYear();
  if (sameMonth) {
    const month = new Intl.DateTimeFormat("en-US", { month: "long" }).format(end);
    return `${month} ${start.getDate()}–${end.getDate()}, ${end.getFullYear()}`;
  }
  if (sameYear) {
    const startText = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(start);
    const endText = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(end);
    return `${startText} – ${endText}`;
  }
  return `${formatTransactionDate(startValue)} – ${formatTransactionDate(endValue)}`;
}

function renderTransactionDate() {
  const defaultDate = "2026-12-09";
  document.querySelector("#variance-date-label").textContent = state.transactionStartDate === defaultDate && state.transactionEndDate === defaultDate
    ? "Yesterday’s transactions"
    : `${formatTransactionPeriod(state.transactionStartDate, state.transactionEndDate)} transactions`;
  document.querySelectorAll(".metric-row").forEach((row) => {
    if (row.querySelector("span")?.textContent === "Time period") {
      row.querySelector("strong").textContent = formatTransactionPeriod(state.transactionStartDate, state.transactionEndDate);
    }
  });
  const pageDescription = document.querySelector(".page-description");
  if (pageDescription) {
    pageDescription.textContent = state.transactionStartDate === defaultDate && state.transactionEndDate === defaultDate
      ? "Review the highest-priority patterns from yesterday’s transactions."
      : `Review the highest-priority patterns from ${formatTransactionPeriod(state.transactionStartDate, state.transactionEndDate)}.`;
  }
}

function renderDatePicker() {
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(state.calendarMonth);
  document.querySelector("#date-picker-heading").textContent = monthLabel;
  document.querySelector(".date-picker-month").setAttribute("aria-expanded", String(state.calendarMode === "months"));
  const calendar = document.querySelector("#date-picker-calendar");
  const monthPicker = document.querySelector("#date-picker-months");
  calendar.hidden = state.calendarMode !== "days";
  monthPicker.hidden = state.calendarMode !== "months";

  if (state.calendarMode === "months") {
    const year = state.calendarMonth.getFullYear();
    monthPicker.innerHTML = `
      <div class="date-picker-year">
        <button type="button" aria-label="Previous year" data-action="previous-date-year"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
        <strong>${year}</strong>
        <button type="button" aria-label="Next year" data-action="next-date-year"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
      </div>
      <div class="date-picker-month-grid">${Array.from({ length: 12 }, (_, month) => `
        <button type="button" class="${month === state.calendarMonth.getMonth() ? "is-current" : ""}" data-date-month="${month}">${new Intl.DateTimeFormat("en-US", { month: "short" }).format(new Date(year, month, 1))}</button>
      `).join("")}</div>
    `;
    return;
  }

  const firstDay = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth(), 1);
  const gridStart = new Date(firstDay.getFullYear(), firstDay.getMonth(), 1 - firstDay.getDay());
  const weekdays = ["S", "M", "T", "W", "T", "F", "S"];
  const cells = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
    const isoDate = dateToIso(date);
    const outsideMonth = date.getMonth() !== state.calendarMonth.getMonth();
    const start = state.pendingTransactionStartDate;
    const end = state.pendingTransactionEndDate;
    const isStart = isoDate === start;
    const isEnd = Boolean(end) && isoDate === end;
    const inRange = Boolean(end) && isoDate > start && isoDate < end;
    return `<button type="button" class="date-picker-day ${outsideMonth ? "is-outside" : ""} ${inRange ? "is-in-range" : ""} ${isStart ? "is-range-start" : ""} ${isEnd ? "is-range-end" : ""} ${isStart && isEnd ? "is-range-single" : ""}" data-date-value="${isoDate}" aria-label="${formatTransactionDate(isoDate)}" aria-pressed="${isStart || isEnd}">${date.getDate()}</button>`;
  });
  calendar.innerHTML = `
    <div class="date-picker-weekdays" aria-hidden="true">${weekdays.map((day) => `<span>${day}</span>`).join("")}</div>
    <div class="date-picker-days">${cells.join("")}</div>
  `;
}

function openDatePicker() {
  const popover = document.querySelector("#variance-date-popover");
  state.pendingTransactionStartDate = state.transactionStartDate;
  state.pendingTransactionEndDate = state.transactionEndDate;
  state.calendarMonth = parseIsoDate(state.transactionStartDate);
  state.calendarMode = "days";
  state.selectingRangeEnd = false;
  renderDatePicker();
  popover.hidden = false;
  document.querySelector("#variance-date-trigger").setAttribute("aria-expanded", "true");
  document.querySelector(".date-picker-day.is-range-start")?.focus();
}

function closeDatePicker() {
  document.querySelector("#variance-date-popover").hidden = true;
  document.querySelector("#variance-date-trigger").setAttribute("aria-expanded", "false");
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
    document.querySelector("#variance-side-sheet").hidden = true;
    document.querySelector("#variance-sheet-backdrop").hidden = true;
    renderDetail();
  }
  renderTransactionDate();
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
  const [lastX, lastY] = points.split(" ").at(-1).split(",");

  return `
    <svg class="evidence-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Illustrative trend in the sample variance signal">
      <path class="chart-grid" d="M0 18H${width}M0 54H${width}" />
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
  const signalTrend = item.group === "Provider Credentials & History"
    ? ""
    : `${chartMarkup(item.trend)}<div class="chart-labels"><span>14 days ago</span><span>Yesterday</span></div>`;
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
        <strong>${item.variance} ${String(item.variance).includes("%") ? "change" : "signal"}</strong>
        <span>${item.detail.replace(/\.+$/, "")}. Detected ${item.detected}.</span>
      </div>
      ${signalTrend}
      <div class="metric-row"><span>Priority</span><strong>${item.priority}</strong></div>
    </section>
    <section class="detail-section" aria-labelledby="why-flagged">
      <h3 id="why-flagged">Why it was flagged</h3>
      <p>${item.classificationDescription}</p>
      <div class="metric-row"><span>Classification</span><strong>${item.group}</strong></div>
      <div class="metric-row"><span>Time period</span><strong>December 8, 2026</strong></div>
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
  const groups = [...new Set(varianceClassifications.map((item) => item.group))];
  const activeItems = openItems();
  const activeProviders = new Set(activeItems.map((item) => item.npi));
  const providerSignalCounts = new Map();
  activeItems.forEach((item) => providerSignalCounts.set(item.npi, (providerSignalCounts.get(item.npi) || 0) + 1));
  document.querySelector("#variance-open-count").textContent = String(activeItems.length);
  document.querySelector("#variance-provider-count").textContent = String(activeProviders.size);
  document.querySelector("#variance-overlap-count").textContent = String([...providerSignalCounts.values()].filter((count) => count > 1).length);
  document.querySelector("#variance-completed-count").textContent = String(state.completedToday);
  document.querySelector("#variance-completed-total").textContent = `of ${observations.length} closed`;
  document.querySelector("#variance-categories").innerHTML = groups.map((group) => {
    const classifications = varianceClassifications.filter((item) => item.group === group);
    const groupItems = activeItems.filter((item) => classifications.some((classification) => classification.label === item.type));
    const groupProviders = new Set(groupItems.map((item) => item.npi)).size;
    const groupIndex = groups.indexOf(group);
    return `
      <section class="variance-group-card variance-color-${groupIndex}" aria-labelledby="variance-group-${groupIndex}">
        <button class="variance-group-card-heading" id="variance-group-${groupIndex}" type="button" data-variance-group="${group}">
          <span class="variance-card-icon" aria-hidden="true">${["⌁", "✧", "⌖", "▤", "♧", "⌘"][groupIndex]}</span>
          <span class="variance-group-card-title"><strong>${group}</strong><small>${classifications.length} variance ${classifications.length === 1 ? "type" : "types"}</small></span>
          <span class="variance-group-card-count"><strong>${groupProviders}</strong><small>prescribers</small></span>
          <span class="variance-card-arrow" aria-hidden="true">›</span>
        </button>
        <div class="variance-classification-list">
          ${classifications.map((classification) => {
            const categoryItems = activeItems.filter((item) => item.type === classification.label);
            const providerCount = new Set(categoryItems.map((item) => item.npi)).size;
            return `
              <button class="variance-classification ${state.selectedVarianceType === classification.label ? "is-selected" : ""}" type="button" data-variance-category="${classification.label}" aria-pressed="${state.selectedVarianceType === classification.label}">
                <span class="variance-classification-copy"><strong>${classification.label}</strong><small>${classification.description}</small></span>
                <span class="variance-classification-count">${providerCount}</span>
              </button>
            `;
          }).join("")}
        </div>
        <div class="variance-group-card-footer">
          <span class="variance-priority-count is-high">${groupItems.filter((item) => item.priority === "High").length} high</span>
          <span class="variance-priority-count is-medium">${groupItems.filter((item) => item.priority === "Medium").length} medium</span>
          <span class="variance-priority-count is-low">${groupItems.filter((item) => item.priority === "Low").length} low</span>
          <span class="variance-observation-count">${groupItems.length} ${groupItems.length === 1 ? "observation" : "observations"}</span>
        </div>
      </section>
    `;
  }).join("");
}

function getVarianceQueueItems() {
  const groupTypes = varianceClassifications
    .filter((classification) => classification.group === state.selectedVarianceGroup)
    .map((classification) => classification.label);
  const search = state.varianceSearch.toLowerCase();
  return openItems()
    .filter((item) => groupTypes.includes(item.type))
    .filter((item) => !state.selectedVarianceType || item.type === state.selectedVarianceType)
    .filter((item) => !search || `${item.name} ${item.npi} ${item.type} ${item.title} ${item.evidence} ${item.variance}`.toLowerCase().includes(search))
    .sort((a, b) => {
      const priorityOrder = { High: 0, Medium: 1, Low: 2 };
      const magnitude = (item) => Number(item.variance.replace(/[^0-9.-]/g, "")) || 0;
      return priorityOrder[a.priority] - priorityOrder[b.priority] || magnitude(b) - magnitude(a) || a.name.localeCompare(b.name);
    });
}

function renderVarianceView() {
  const overview = document.querySelector("#variance-overview");
  const groupDetail = document.querySelector("#variance-group-detail");
  const sideSheet = document.querySelector("#variance-side-sheet");
  const backdrop = document.querySelector("#variance-sheet-backdrop");
  if (!state.selectedVarianceGroup) {
    overview.hidden = false;
    groupDetail.hidden = true;
    sideSheet.hidden = true;
    backdrop.hidden = true;
    return;
  }

  overview.hidden = true;
  groupDetail.hidden = false;
  const groupClassifications = varianceClassifications.filter((item) => item.group === state.selectedVarianceGroup);
  const groupIndex = [...new Set(varianceClassifications.map((item) => item.group))].indexOf(state.selectedVarianceGroup);
  const groupOpenItems = openItems().filter((item) => groupClassifications.some((classification) => classification.label === item.type));
  document.querySelector("#variance-group-title").textContent = state.selectedVarianceGroup;
  document.querySelector("#variance-group-description").textContent = `Review ${groupClassifications.length} variance ${groupClassifications.length === 1 ? "type" : "types"} and disposition each observation independently.`;
  const groupIcon = document.querySelector(".variance-group-icon");
  groupIcon.className = `variance-group-icon variance-color-${groupIndex}`;
  groupIcon.textContent = ["⌁", "✧", "⌖", "▤", "♧", "⌘"][groupIndex];
  document.querySelector("#variance-group-chips").innerHTML = `
    <button class="variance-filter-chip ${state.selectedVarianceType ? "" : "is-selected"}" type="button" data-clear-variance-type aria-pressed="${!state.selectedVarianceType}">All types <span>${new Set(groupOpenItems.map((item) => item.npi)).size}</span></button>
    ${groupClassifications.map((classification) => {
      const count = new Set(groupOpenItems.filter((item) => item.type === classification.label).map((item) => item.npi)).size;
      return `<button class="variance-filter-chip ${state.selectedVarianceType === classification.label ? "is-selected" : ""}" type="button" data-variance-category="${classification.label}" aria-pressed="${state.selectedVarianceType === classification.label}">${classification.label} <span>${count}</span></button>`;
    }).join("")}
  `;

  const queueItems = getVarianceQueueItems();
  document.querySelector("#variance-queue-title").textContent = state.selectedVarianceType || "Prescribers in this variance";
  document.querySelector("#variance-results-count").textContent = `${queueItems.length} ${queueItems.length === 1 ? "observation" : "observations"}`;
  document.querySelector("#variance-empty-state").hidden = queueItems.length > 0;
  document.querySelector(".variance-table").hidden = queueItems.length === 0;
  varianceRows.innerHTML = queueItems.map((item) => {
    const otherVarianceCount = openItems().filter((other) => other.npi === item.npi && other.id !== item.id).length;
    const classification = varianceClassifications.find((entry) => entry.label === item.type);
    return `
      <tr class="${item.id === state.varianceObservationId ? "is-selected" : ""}" data-variance-provider-id="${item.npi}" data-variance-observation-id="${item.id}" tabindex="0" aria-selected="${item.id === state.varianceObservationId}">
        <td><span class="priority-badge priority-${item.priority.toLowerCase()}">${item.priority}</span></td>
        <td><span class="prescriber-name">${item.name}</span><span class="prescriber-npi">${item.npi}</span></td>
        <td><span class="variance-label-tag">${item.type}</span></td>
        <td><span class="observation-title">${item.title}</span><span class="observation-type">${classification?.detail || item.detail}</span></td>
        <td><span class="variance-value">${item.variance}</span></td>
        <td>${otherVarianceCount ? `<span class="other-variance-count">${otherVarianceCount} other</span>` : '<span class="muted-cell">—</span>'}</td>
        <td><span class="assignment-label">${item.assigned === "Me" ? "Assigned to me" : escapeHtml(item.assigned)}</span></td>
        <td><span class="status-badge ${statusClass(item.status)}">${item.status}</span></td>
      </tr>
    `;
  }).join("");

  if (state.varianceObservationId) {
    const selected = observations.find((item) => item.id === state.varianceObservationId && item.npi === state.varianceProviderId);
    if (selected) {
      renderVarianceSheet(selected);
      sideSheet.hidden = false;
      backdrop.hidden = false;
      openVarianceSheet();
      return;
    }
    state.varianceObservationId = null;
    state.varianceProviderId = null;
  }
  sideSheet.classList.remove("is-open");
  sideSheet.setAttribute("aria-modal", "false");
  sideSheet.hidden = true;
  backdrop.classList.remove("is-open");
  backdrop.hidden = true;
}

function renderVarianceSheet(item) {
  const providerItems = observations.filter((entry) => entry.npi === item.npi);
  const openCount = providerItems.filter((entry) => entry.status !== "Resolved").length;
  const currentClassification = varianceClassifications.find((entry) => entry.label === item.type);
  const chart = chartMarkup(item.trend);
  const queueItems = getVarianceQueueItems();
  const queueIndex = queueItems.findIndex((entry) => entry.id === item.id);
  const related = providerItems.map((entry) => {
    const classification = varianceClassifications.find((candidate) => candidate.label === entry.type);
    return `
      <button class="variance-signal-card ${entry.id === item.id ? "is-selected" : ""}" type="button" data-select-variance-observation="${entry.id}" aria-pressed="${entry.id === item.id}">
        <span class="variance-signal-card-top"><strong>${entry.type}</strong><span class="status-badge ${statusClass(entry.status)}">${entry.status}</span></span>
        <span class="variance-signal-title">${entry.title}</span>
        <span class="variance-signal-meta">${entry.variance} <span aria-hidden="true">·</span> ${classification?.detail || entry.detail}</span>
      </button>
    `;
  }).join("");
  const assignmentEditor = state.assignmentOtherOpen && state.varianceProviderId === item.npi
    ? `
      <form class="variance-assignment-editor" id="variance-assignment-form">
        <label class="form-field" for="variance-assignee-name">
          <span>Teammate name</span>
          <input id="variance-assignee-name" name="assignee" type="text" required maxlength="80" placeholder="Enter a teammate's name">
        </label>
        <button class="button button-primary" type="submit">Assign</button>
      </form>
    `
    : "";

  varianceDetailPanel.innerHTML = `
    <div class="variance-provider-heading">
      <div class="variance-provider-title">
        <span class="eyebrow">${item.id} <span class="status-badge ${statusClass(item.status)}">${item.status}</span></span>
        <h2>${item.name}</h2>
        <p>${item.specialty} <span aria-hidden="true">·</span> ${item.npi}</p>
      </div>
      <div class="variance-assignee-display">
        <div class="variance-assignee-current"><span>Assigned to</span><strong>${item.assigned === "Me" ? "You" : escapeHtml(item.assigned)}</strong></div>
        <div class="variance-assignment-actions">
          <button class="button button-secondary" type="button" data-action="assign-to-me" ${item.assigned === "Me" ? "disabled" : ""}>${item.assigned === "Me" ? "Assigned to me" : "Assign to me"}</button>
          <button class="action-link" type="button" data-action="assign-to-other" aria-expanded="${state.assignmentOtherOpen && state.varianceProviderId === item.npi}">Assign to someone else</button>
        </div>
        ${assignmentEditor}
        <small>Assignment applies to all this provider’s variances.</small>
      </div>
    </div>
    <section class="variance-sheet-section">
      <div class="variance-sheet-section-heading"><div><h3>Flagged variances</h3><p>${openCount} open ${openCount === 1 ? "observation" : "observations"} for this prescriber</p></div><span class="variance-section-count">${providerItems.length}</span></div>
      <div class="variance-signal-list">${related}</div>
    </section>
    <section class="variance-sheet-section variance-evidence-section">
      <div class="variance-sheet-section-heading">
        <div><h3>Review evidence</h3><p>${currentClassification?.group || ""} <span aria-hidden="true">·</span> ${item.detected}</p></div>
        <a class="action-link variance-research-link" href="#" data-action="research">View prescriber in Research <span aria-hidden="true">↗</span></a>
      </div>
      <div class="variance-evidence-card">
        <div class="variance-evidence-callout"><span class="eyebrow">What happened</span><strong>${item.evidence}</strong><p>${item.comparison}</p></div>
        <div class="trend-chart">${chart}</div>
        <div class="trend-legend"><span>Historical activity</span><strong>${item.variance}</strong></div>
      </div>
      <div class="variance-profile-grid">
        <div><span>Specialty</span><strong>${item.specialty}</strong></div>
        <div><span>Practice footprint</span><strong>${item.states}</strong></div>
        <div><span>Provider profile</span><strong>${item.profile}</strong></div>
        <div><span>Prior review</span><strong>${item.history}</strong></div>
      </div>
    </section>
    <form class="variance-disposition-form" id="variance-disposition-form" novalidate>
      <div class="variance-sheet-section-heading"><div><h3>Record disposition</h3><p>Applies only to <strong>${item.type}</strong>. Other variances remain independent.</p></div></div>
      <div class="variance-disposition-fields">
        <label class="form-field"><span>Status</span><select id="sheet-disposition-status" name="status">
          ${["New", "In research", "Escalated", "Resolved"].map((status) => `<option ${status === item.status ? "selected" : ""}>${status}</option>`).join("")}
        </select></label>
        <label class="form-field"><span>Reason / outcome <span class="field-optional">(required to resolve)</span></span><select id="sheet-disposition-reason" name="reason">
          <option value="">Select a reason</option>
          ${["Confirmed concern", "False positive", "Expected activity", "Insufficient information", "Duplicate observation", "Other"].map((reason) => `<option ${reason === item.reason ? "selected" : ""}>${reason}</option>`).join("")}
        </select></label>
        <label class="form-field"><span>Notes <span class="field-optional" id="sheet-notes-requirement">Optional</span></span><textarea id="sheet-disposition-notes" name="notes" rows="3" placeholder="Add context for this disposition">${escapeHtml(item.notes || "")}</textarea><small class="field-help">Notes stay internal to your organization.</small></label>
        <p class="form-error" id="sheet-form-error" role="alert" hidden></p>
      </div>
      <div class="variance-internal-note"><span aria-hidden="true">ⓘ</span><span>This disposition is recorded for your organization only. It does not update the Research dashboard or determine another pharmacy’s decision.</span></div>
      <footer class="variance-sheet-footer">
        <button class="button button-tertiary" type="button" data-action="close-variance-sheet">Back to queue</button>
        <span class="variance-step-count">${queueIndex >= 0 ? queueIndex + 1 : 1} of ${queueItems.length || 1}</span>
        <button class="button button-secondary" type="button" data-action="skip-variance">Skip</button>
        <button class="button button-primary" type="submit">Save &amp; review next variance</button>
      </footer>
    </form>
  `;
}

function openVarianceSheet() {
  const sideSheet = document.querySelector("#variance-side-sheet");
  const backdrop = document.querySelector("#variance-sheet-backdrop");
  if (sideSheet.classList.contains("is-open")) {
    sideSheet.setAttribute("aria-modal", "true");
    return;
  }

  window.clearTimeout(state.varianceSheetTimer);
  sideSheet.hidden = false;
  backdrop.hidden = false;
  sideSheet.setAttribute("aria-modal", "true");
  window.requestAnimationFrame(() => {
    sideSheet.classList.add("is-open");
    backdrop.classList.add("is-open");
    document.querySelector(".variance-sheet-close").focus();
  });
}

function closeVarianceSheet(restoreFocus = true) {
  const sideSheet = document.querySelector("#variance-side-sheet");
  const backdrop = document.querySelector("#variance-sheet-backdrop");
  window.clearTimeout(state.varianceSheetTimer);
  state.varianceProviderId = null;
  state.varianceObservationId = null;
  state.assignmentOtherOpen = false;
  sideSheet.setAttribute("aria-modal", "false");

  if (!restoreFocus) {
    sideSheet.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    sideSheet.hidden = true;
    backdrop.hidden = true;
    return;
  }

  sideSheet.setAttribute("aria-modal", "false");
  sideSheet.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  varianceRows.querySelectorAll(".is-selected").forEach((row) => row.classList.remove("is-selected"));
  varianceRows.querySelectorAll('[aria-selected="true"]').forEach((row) => row.setAttribute("aria-selected", "false"));
  state.varianceSheetTimer = window.setTimeout(() => {
    sideSheet.hidden = true;
    backdrop.hidden = true;
    if (state.variancePreviousFocus instanceof HTMLElement) {
      state.variancePreviousFocus.focus();
    }
  }, 240);
}

function setView(view) {
  if (state.viewMode !== view) closeVarianceSheet(false);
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

function saveVarianceDisposition(event) {
  event.preventDefault();
  const item = observations.find((observation) => observation.id === state.varianceObservationId);
  if (!item) return;

  const status = document.querySelector("#sheet-disposition-status").value;
  const reason = document.querySelector("#sheet-disposition-reason").value;
  const notes = document.querySelector("#sheet-disposition-notes").value.trim();
  const error = document.querySelector("#sheet-form-error");

  if (status === "Resolved" && !reason) {
    error.textContent = "Choose a reason before resolving this observation.";
    error.hidden = false;
    document.querySelector("#sheet-disposition-reason").focus();
    return;
  }
  if (status === "Resolved" && ["Other", "Confirmed concern"].includes(reason) && !notes) {
    error.textContent = `Add a note when recording “${reason}”.`;
    error.hidden = false;
    document.querySelector("#sheet-disposition-notes").focus();
    return;
  }
  if (status === "Escalated" && !notes) {
    error.textContent = "Add a note so the compliance lead knows what needs follow-up.";
    error.hidden = false;
    document.querySelector("#sheet-disposition-notes").focus();
    return;
  }

  const queueBeforeSave = getVarianceQueueItems();
  const currentIndex = queueBeforeSave.findIndex((entry) => entry.id === item.id);
  const providerQueueBeforeSave = observations.filter((entry) => entry.npi === item.npi && entry.status !== "Resolved");
  const providerIndex = providerQueueBeforeSave.findIndex((entry) => entry.id === item.id);
  const nextProviderObservation = providerQueueBeforeSave.slice(Math.max(0, providerIndex + 1))[0];
  const wasResolved = item.status === "Resolved";
  item.status = status;
  item.reason = reason;
  item.notes = notes;
  item.history = status === "Resolved"
    ? `Resolved today · ${reason}`
    : status === "Escalated"
      ? "Escalated today · Follow-up requested"
      : status === "New"
        ? "New · Disposition updated just now"
        : "In research · Updated just now";
  if (status === "Resolved" && !wasResolved) state.completedToday += 1;

  const next = nextProviderObservation?.id !== item.id
    ? nextProviderObservation
    : queueBeforeSave.slice(Math.max(0, currentIndex + 1)).find((entry) => entry.id !== item.id && entry.status !== "Resolved");
  if (next) {
    state.varianceProviderId = next.npi;
    state.varianceObservationId = next.id;
  } else {
    closeVarianceSheet(false);
  }
  renderSummary();
  renderRows();
  showToast("Disposition saved", "Recorded for this observation only in the prototype.");
}

function skipVarianceObservation() {
  const queueItems = getVarianceQueueItems();
  const current = observations.find((item) => item.id === state.varianceObservationId);
  const providerItems = current
    ? observations.filter((item) => item.npi === current.npi && item.status !== "Resolved")
    : [];
  const providerIndex = providerItems.findIndex((item) => item.id === state.varianceObservationId);
  const currentIndex = queueItems.findIndex((item) => item.id === state.varianceObservationId);
  const next = providerItems.slice(providerIndex + 1)[0]
    || queueItems.slice(Math.max(0, currentIndex + 1)).find((item) => item.id !== state.varianceObservationId);
  if (!next) {
    showToast("End of this queue", "There are no more observations to review in this selection.");
    return;
  }
  state.varianceProviderId = next.npi;
  state.varianceObservationId = next.id;
  renderVarianceView();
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
  const datePopover = document.querySelector("#variance-date-popover");
  if (!datePopover.hidden && !event.target.closest("#variance-date-control")) {
    datePopover.hidden = true;
    document.querySelector("#variance-date-trigger").setAttribute("aria-expanded", "false");
  }

  const row = event.target.closest("[data-observation-id]");
  if (row) {
    state.selectedId = row.dataset.observationId;
    renderRows();
    return;
  }

  const providerRow = event.target.closest("[data-variance-provider-id]");
  if (providerRow) {
    state.variancePreviousFocus = document.activeElement;
    state.varianceProviderId = providerRow.dataset.varianceProviderId;
    state.varianceObservationId = providerRow.dataset.varianceObservationId;
    state.assignmentOtherOpen = false;
    renderVarianceView();
    renderVarianceCategories();
    return;
  }

  const relatedSignal = event.target.closest("[data-select-variance-observation]");
  if (relatedSignal) {
    const item = observations.find((observation) => observation.id === relatedSignal.dataset.selectVarianceObservation);
    if (!item) return;
    if (item.npi !== state.varianceProviderId) state.assignmentOtherOpen = false;
    state.varianceObservationId = item.id;
    state.varianceProviderId = item.npi;
    renderVarianceView();
    return;
  }

  const varianceGroup = event.target.closest("[data-variance-group]");
  if (varianceGroup) {
    state.selectedVarianceGroup = varianceGroup.dataset.varianceGroup;
    state.selectedVarianceType = null;
    state.varianceSearch = "";
    document.querySelector("#variance-search").value = "";
    state.varianceProviderId = null;
    state.varianceObservationId = null;
    renderVarianceView();
    return;
  }

  const clearVarianceType = event.target.closest("[data-clear-variance-type]");
  if (clearVarianceType) {
    state.selectedVarianceType = null;
    state.varianceProviderId = null;
    state.varianceObservationId = null;
    renderVarianceView();
    return;
  }

  const varianceCategory = event.target.closest("[data-variance-category]");
  if (varianceCategory) {
    const classification = varianceClassifications.find((item) => item.label === varianceCategory.dataset.varianceCategory);
    if (!classification) return;
    state.selectedVarianceGroup = classification.group;
    state.selectedVarianceType = varianceCategory.dataset.varianceCategory;
    state.varianceProviderId = null;
    state.varianceObservationId = null;
    renderVarianceCategories();
    renderVarianceView();
    return;
  }

  const viewTab = event.target.closest("[data-view]");
  if (viewTab) {
    setView(viewTab.dataset.view);
    return;
  }

  const calendarDay = event.target.closest("[data-date-value]");
  if (calendarDay) {
    const selectedDate = calendarDay.dataset.dateValue;
    if (!state.selectingRangeEnd) {
      state.pendingTransactionStartDate = selectedDate;
      state.pendingTransactionEndDate = null;
      state.selectingRangeEnd = true;
    } else {
      if (selectedDate < state.pendingTransactionStartDate) {
        state.pendingTransactionEndDate = state.pendingTransactionStartDate;
        state.pendingTransactionStartDate = selectedDate;
      } else {
        state.pendingTransactionEndDate = selectedDate;
      }
      state.selectingRangeEnd = false;
    }
    state.calendarMonth = parseIsoDate(selectedDate);
    renderDatePicker();
    return;
  }

  const selectedMonth = event.target.closest("[data-date-month]");
  if (selectedMonth) {
    state.calendarMonth = new Date(state.calendarMonth.getFullYear(), Number(selectedMonth.dataset.dateMonth), 1);
    state.calendarMode = "days";
    renderDatePicker();
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action && event.target.closest("#variance-date-trigger")) {
    openDatePicker();
    return;
  }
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
    state.selectedVarianceGroup = null;
    state.selectedVarianceType = null;
    state.varianceSearch = "";
    document.querySelector("#variance-search").value = "";
    closeVarianceSheet(false);
    renderVarianceCategories();
    renderVarianceView();
  }
  if (action === "close-variance-sheet") closeVarianceSheet();
  if (action === "skip-variance") skipVarianceObservation();
  if (action === "assign-to-me") {
    observations.filter((item) => item.npi === state.varianceProviderId).forEach((item) => { item.assigned = "Me"; });
    state.assignmentOtherOpen = false;
    renderVarianceView();
    showToast("Provider assigned", "All variances for this provider are assigned to you.");
  }
  if (action === "assign-to-other") {
    state.assignmentOtherOpen = !state.assignmentOtherOpen;
    renderVarianceView();
    if (state.assignmentOtherOpen) document.querySelector("#variance-assignee-name")?.focus();
  }
  if (action === "cancel-variance-date") {
    closeDatePicker();
    document.querySelector("#variance-date-trigger").focus();
  }
  if (action === "toggle-date-months") {
    state.calendarMode = state.calendarMode === "months" ? "days" : "months";
    renderDatePicker();
  }
  if (action === "previous-date-month" || action === "next-date-month") {
    const delta = action === "previous-date-month" ? -1 : 1;
    state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() + delta, 1);
    renderDatePicker();
  }
  if (action === "previous-date-year" || action === "next-date-year") {
    const delta = action === "previous-date-year" ? -1 : 1;
    state.calendarMonth = new Date(state.calendarMonth.getFullYear() + delta, state.calendarMonth.getMonth(), 1);
    renderDatePicker();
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
    state.variancePreviousFocus = document.activeElement;
    state.varianceProviderId = providerRow.dataset.varianceProviderId;
    state.varianceObservationId = providerRow.dataset.varianceObservationId;
    state.assignmentOtherOpen = false;
    renderVarianceView();
    renderVarianceCategories();
  }
  if (event.target.matches?.('[role="tab"]') && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const target = event.key === "ArrowRight" || event.key === "End" ? "variance" : "prescriber";
    setView(target);
    document.querySelector(target === "variance" ? "#variance-tab" : "#prescriber-tab").focus();
  }
  if (event.key === "Escape") {
    if (!modal.hidden) closeDialog();
    else if (!document.querySelector("#variance-side-sheet").hidden) closeVarianceSheet();
    else if (!document.querySelector("#variance-date-popover").hidden) {
      closeDatePicker();
      document.querySelector("#variance-date-trigger").focus();
    }
  }
  if (event.key === "Tab" && modal.hidden && !document.querySelector("#variance-side-sheet").hidden) {
    const sideSheet = document.querySelector("#variance-side-sheet");
    const focusable = [...sideSheet.querySelectorAll("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)")];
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
document.addEventListener("submit", (event) => {
  if (event.target.id === "variance-assignment-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const assignee = String(formData.get("assignee") || "").trim();
    if (!assignee) {
      document.querySelector("#variance-assignee-name")?.focus();
      return;
    }
    observations.filter((item) => item.npi === state.varianceProviderId).forEach((item) => { item.assigned = assignee; });
    state.assignmentOtherOpen = false;
    renderVarianceView();
    showToast("Provider assigned", `All variances for this provider are assigned to ${assignee}.`);
  }
  if (event.target.id === "variance-disposition-form") saveVarianceDisposition(event);
  if (event.target.id === "variance-date-popover") {
    event.preventDefault();
    state.transactionStartDate = state.pendingTransactionStartDate;
    state.transactionEndDate = state.pendingTransactionEndDate || state.pendingTransactionStartDate;
    closeDatePicker();
    renderRows();
    showToast("Transaction period updated", `Showing the sample review for ${formatTransactionPeriod(state.transactionStartDate, state.transactionEndDate)}.`);
  }
});
document.addEventListener("change", (event) => {
  if (event.target.id === "sheet-disposition-status") {
    const requirement = document.querySelector("#sheet-notes-requirement");
    if (requirement) requirement.textContent = event.target.value === "Escalated" ? "Required for escalation" : "Optional";
  }
});
document.querySelector("#variance-search").addEventListener("input", (event) => {
  state.varianceSearch = event.target.value.trim();
  renderVarianceView();
});
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeDialog();
});

renderSummary();
renderRows();
