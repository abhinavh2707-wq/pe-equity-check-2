// toolkitApp.js — Activity list, detail view, and class-level effort record (no rankings)
import { loadToolkitState, saveToolkitState, resetToolkitState } from "./toolkitData.js";

let state = loadToolkitState();
let activeView = "toolkit";
let selectedBand = "all";
let selectedActivityId = state.activities[0]?.id || null;

const app = document.getElementById("app");

function esc(v = "") {
  return String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderToolkit() {
  const bands = ["all", "1-3", "4-6", "7-10"];
  const filtered = selectedBand === "all"
    ? state.activities
    : state.activities.filter((a) => a.gradeBand === selectedBand);

  const detail = state.activities.find((a) => a.id === selectedActivityId) || filtered[0] || state.activities[0];

  app.innerHTML = `
    <section class="card">
      <h2 style="margin:0 0 6px;">Grade-Band Activities</h2>
      <p style="margin:0 0 12px; color:var(--muted);">Select a grade band to browse activities, then open any card for full steps and adaptations.</p>
      <div class="bands">
        ${bands.map((b) => `
          <button class="band-btn ${selectedBand === b ? "active" : ""}" data-band="${b}" type="button">
            ${b === "all" ? "All Bands" : `Grades ${b}`}
          </button>
        `).join("")}
      </div>

      <div class="grid-2">
        ${filtered.map((a) => `
          <article class="activity-item">
            <span class="tag">Grades ${esc(a.gradeBand)} · ${esc(a.durationMin)} min</span>
            <h3 style="margin:4px 0;">${esc(a.title)}</h3>
            <p style="margin:0 0 10px; color:var(--muted);">${esc(a.focus)}</p>
            <button class="btn-ghost" data-open="${esc(a.id)}" type="button">View steps &amp; adaptations</button>
          </article>
        `).join("")}
      </div>
    </section>

    ${detail ? `
      <section class="card">
        <span class="tag">Activity Detail · Grades ${esc(detail.gradeBand)}</span>
        <h2 style="margin:4px 0 8px;">${esc(detail.title)}</h2>
        <p style="margin:0 0 10px;"><strong>Steps:</strong></p>
        <ol style="margin:0 0 12px; padding-left:20px;">
          ${detail.steps.map((s) => `<li>${esc(s)}</li>`).join("")}
        </ol>
        <div class="adapt-box">
          <strong>Ability adaptation:</strong> ${esc(detail.adaptations.ability)}
        </div>
        <div class="adapt-box">
          <strong>Fitness adaptation:</strong> ${esc(detail.adaptations.fitness)}
        </div>
        <p style="margin:12px 0 0;"><strong>Group reflection prompt:</strong> ${esc(detail.reflectionPrompt)}</p>
      </section>
    ` : ""}
  `;

  app.querySelectorAll("[data-band]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedBand = btn.dataset.band;
      const first = selectedBand === "all"
        ? state.activities[0]
        : state.activities.find((a) => a.gradeBand === selectedBand);
      if (first) selectedActivityId = first.id;
      renderToolkit();
    });
  });

  app.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedActivityId = btn.dataset.open;
      renderToolkit();
    });
  });
}

function renderEffort() {
  const counts = state.effortRecords.reduce((acc, r) => {
    acc[r.recognitionType] = (acc[r.recognitionType] || 0) + 1;
    return acc;
  }, {});

  app.innerHTML = `
    <section class="card">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; align-items:center;">
        <div>
          <h2 style="margin:0;">Class &amp; Activity Effort Record</h2>
          <p style="margin:4px 0 0; color:var(--muted);">Recognises effort, improvement, and teamwork at the class level—never individual scores or rankings.</p>
        </div>
        <button class="btn-ghost" id="resetToolkitBtn" type="button">Reset simulated records</button>
      </div>
      <div class="bands" style="margin-top:12px;">
        <span class="tag">Effort: ${counts.Effort || 0}</span>
        <span class="tag">Improvement: ${counts.Improvement || 0}</span>
        <span class="tag">Teamwork: ${counts.Teamwork || 0}</span>
      </div>
    </section>

    <section class="card">
      <h3 style="margin-top:0;">Add Class Recognition Entry</h3>
      <form id="effortForm">
        <div class="grid-2">
          <div>
            <label for="effBand">Grade band</label>
            <select id="effBand">
              <option value="1-3">Grades 1–3</option>
              <option value="4-6">Grades 4–6</option>
              <option value="7-10">Grades 7–10</option>
            </select>
          </div>
          <div>
            <label for="effType">Recognition focus</label>
            <select id="effType">
              <option value="Effort">Effort</option>
              <option value="Improvement">Improvement</option>
              <option value="Teamwork">Teamwork</option>
            </select>
          </div>
        </div>
        <label for="effActivity">Activity</label>
        <select id="effActivity">
          ${state.activities.map((a) => `<option value="${esc(a.id)}">${esc(a.title)} (Grades ${esc(a.gradeBand)})</option>`).join("")}
        </select>
        <label for="effSize">Class group size (aggregate only)</label>
        <input id="effSize" type="number" min="5" value="24" required />
        <label for="effNote">Class observation note (no names or rankings)</label>
        <textarea id="effNote" required placeholder="How did the class show effort, improvement, or teamwork?"></textarea>
        <button class="btn" type="submit">Save recognition entry</button>
      </form>
    </section>

    <section class="card">
      <h3 style="margin-top:0;">Recorded Class Entries (${state.effortRecords.length})</h3>
      ${state.effortRecords.map((r) => {
        const act = state.activities.find((a) => a.id === r.activityId);
        return `
          <div class="record-row">
            <span class="tag">${esc(r.recognitionType)} · Grades ${esc(r.gradeBand)} · ${esc(r.date)}</span>
            <div><strong>${esc(act ? act.title : r.activityId)}</strong> (Group size: ${esc(r.classGroupSize)})</div>
            <p style="margin:4px 0 0;">${esc(r.summaryNote)}</p>
          </div>
        `;
      }).join("")}
    </section>
  `;

  document.getElementById("effortForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.effortRecords.unshift({
      id: "eff-" + Date.now(),
      gradeBand: document.getElementById("effBand").value,
      activityId: document.getElementById("effActivity").value,
      classGroupSize: Math.max(5, Number(document.getElementById("effSize").value) || 5),
      recognitionType: document.getElementById("effType").value,
      summaryNote: document.getElementById("effNote").value.trim(),
      date: new Date().toISOString().slice(0, 10),
      isSimulated: true
    });
    saveToolkitState(state);
    renderEffort();
  });

  document.getElementById("resetToolkitBtn").addEventListener("click", () => {
    state = resetToolkitState();
    renderEffort();
  });
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeView = btn.dataset.view;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b === btn));
    if (activeView === "effort") renderEffort();
    else renderToolkit();
  });
});

renderToolkit();
