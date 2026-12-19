// Anonymous Student Input & Activity Votes
// Privacy-first: no names, logins, emails, timestamps, or individual response logs.
// Teachers see only grouped barrier counts/themes and activity vote totals.

export const anonymityNotice =
  "100% Anonymous: No name, login, or contact details are collected. Please do not share sensitive personal stories. Teachers only see grouped totals and themes.";

export const barrierOptions = [
  { id: "fear-of-judgement", label: "Fear of judgement or being watched" },
  { id: "equipment-access", label: "Lack of equipment or gear access" },
  { id: "space-safety", label: "Space safety or crowded play area" },
  { id: "period-discomfort", label: "Discomfort during periods / access to breaks" },
  { id: "pace-or-confidence", label: "Activity pace feels too fast or competitive" }
];

export const activityVoteOptions = [
  { id: "team-relay", label: "Cooperative Team Relay" },
  { id: "yoga-stretch", label: "Yoga, Mobility & Stretch" },
  { id: "badminton-freeplay", label: "Casual Badminton / Free Play" },
  { id: "dance-circuit", label: "Music & Choose-Your-Pace Circuit" }
];

// Simulated aggregate totals for testing (no individual rows or identifiers stored)
const initialAggregates = {
  barriers: {
    "fear-of-judgement": 6,
    "equipment-access": 4,
    "space-safety": 3,
    "period-discomfort": 5,
    "pace-or-confidence": 4
  },
  votes: {
    "team-relay": 5,
    "yoga-stretch": 7,
    "badminton-freeplay": 8,
    "dance-circuit": 6
  },
  totalSubmissions: 14
};

const STORAGE_KEY = "pe_equity_anon_aggregates_v1";

function loadAggregates() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  return structuredClone(initialAggregates);
}

function saveAggregates(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_) {}
}

// Updates ONLY aggregate counters — never appends an individual response record
export function submitAnonymousInput({ barrierId, activityId }) {
  const data = loadAggregates();
  if (barrierId && barrierId in data.barriers) {
    data.barriers[barrierId] += 1;
  }
  if (activityId && activityId in data.votes) {
    data.votes[activityId] += 1;
  }
  data.totalSubmissions += 1;
  saveAggregates(data);
  return data;
}

export function renderAnonymousInputApp(container) {
  let state = loadAggregates();

  function render(message = "") {
    const maxBarrier = Math.max(1, ...Object.values(state.barriers));
    const maxVote = Math.max(1, ...Object.values(state.votes));

    container.innerHTML = `
      <section class="anon-input-section" aria-label="Anonymous student input and teacher summary">
        <p class="privacy-banner" role="note">${anonymityNotice}</p>

        <form id="anon-student-form" class="card">
          <h3>Student Check-In (No Login Required)</h3>

          <label for="barrier-select"><strong>Biggest barrier to joining in today (optional)</strong></label>
          <select id="barrier-select" name="barrier">
            <option value="">— Choose a barrier —</option>
            ${barrierOptions.map((b) => `<option value="${b.id}">${b.label}</option>`).join("")}
          </select>

          <label for="activity-select"><strong>Vote for next week's activity</strong></label>
          <select id="activity-select" name="activity" required>
            <option value="">— Pick one activity —</option>
            ${activityVoteOptions.map((a) => `<option value="${a.id}">${a.label}</option>`).join("")}
          </select>

          <button type="submit">Submit Anonymously</button>
          ${message ? `<p class="status-msg" role="status">${message}</p>` : ""}
        </form>

        <div class="card teacher-aggregates">
          <h3>Teacher View: Grouped Themes &amp; Totals Only</h3>
          <p class="meta">Simulated test data included • Total anonymous check-ins: <strong>${state.totalSubmissions}</strong> (no individual responses shown)</p>

          <h4>Barrier Themes (Aggregate Counts)</h4>
          <ul class="bar-list">
            ${barrierOptions
              .map((b) => {
                const count = state.barriers[b.id] || 0;
                const width = Math.round((count / maxBarrier) * 100);
                return `<li><span>${b.label}</span> <strong>${count}</strong><div class="bar" style="width:${width}%"></div></li>`;
              })
              .join("")}
          </ul>

          <h4>Activity Vote Totals</h4>
          <ul class="bar-list">
            ${activityVoteOptions
              .map((a) => {
                const count = state.votes[a.id] || 0;
                const width = Math.round((count / maxVote) * 100);
                return `<li><span>${a.label}</span> <strong>${count}</strong><div class="bar" style="width:${width}%"></div></li>`;
              })
              .join("")}
          </ul>
        </div>
      </section>
    `;

    container.querySelector("#anon-student-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const barrierId = e.target.barrier.value;
      const activityId = e.target.activity.value;
      if (!activityId) return;
      state = submitAnonymousInput({ barrierId, activityId });
      render("Thank you — your anonymous response was added to the class totals.");
    });
  }

  render();
}
