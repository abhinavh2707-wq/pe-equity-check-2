// Admin Editing & Joined Journey Check
// Lets an admin add/edit activities and wellbeing modules in localStorage
// without editing source code. No names, health records, rankings, or individual logs.

const STORAGE_KEYS = {
  activities: "pe_equity_admin_activities_v1",
  modules: "pe_equity_admin_modules_v1",
  actions: "pe_equity_admin_actions_v1"
};

const defaultActivities = [
  {
    id: "act-1",
    gradeBand: "Grades 4–6",
    title: "Cooperative Passing Grid",
    instructions: "Pass in teams of four across a wide zone so everyone touches the ball before scoring.",
    adaptation: "Allow walking pace, larger soft ball, or seated chest passes."
  },
  {
    id: "act-2",
    gradeBand: "Grades 7–10",
    title: "Choose-Your-Pace Circuit",
    instructions: "Rotate through mobility, light cardio, balance, and coordination stations.",
    adaptation: "Two intensity options per station; no timers or rankings."
  }
];

const defaultModules = [
  {
    id: "mod-1",
    topic: "Nutrition & Everyday Fuel",
    teacherIntro: "Focus on steady energy and hydration without labeling foods good or bad.",
    activity: "Balanced Plate / Fuel Mix Sort in small groups.",
    reflectionQuestion: "What simple habit helps you feel ready for class or PE?"
  },
  {
    id: "mod-2",
    topic: "Mental Health & Everyday Stress",
    teacherIntro: "Normalize busy weeks and shifting moods; keep sharing optional.",
    activity: "Co-create a class Reset Menu of low-stakes breaks.",
    reflectionQuestion: "Which reset feels most realistic when pressure builds up?"
  }
];

const defaultActions = [
  {
    id: "action-1",
    gapObserved: "Simulated: Lower equipment access in Zone B",
    actionTaken: "Split cones and soft balls evenly across both zones",
    progressCheck: "Checked in week 2 — participation felt more balanced (no rankings)"
  }
];

function loadList(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  return structuredClone(fallback);
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (_) {}
}

export function renderAdminEditingApp(container) {
  let activities = loadList(STORAGE_KEYS.activities, defaultActivities);
  let modules = loadList(STORAGE_KEYS.modules, defaultModules);
  let actions = loadList(STORAGE_KEYS.actions, defaultActions);
  let editingActivityId = null;
  let editingModuleId = null;

  function render(status = "") {
    const actToEdit = activities.find((a) => a.id === editingActivityId) || {};
    const modToEdit = modules.find((m) => m.id === editingModuleId) || {};

    container.innerHTML = `
      <section class="admin-section" aria-label="Admin content editing and teacher preview">
        <p class="privacy-banner" role="note">
          Educational support only — changes update the teacher toolkit immediately without editing source code.
          No student names, health records, rankings, or individual response histories are stored.
        </p>
        ${status ? `<p class="status-msg" role="status">${status}</p>` : ""}

        <div class="card">
          <h3>${editingActivityId ? "Edit Activity" : "Add Activity"}</h3>
          <form id="admin-activity-form">
            <label>Grade band
              <select name="gradeBand" required>
                ${["Grades 1–3", "Grades 4–6", "Grades 7–10"]
                  .map((g) => `<option value="${g}" ${actToEdit.gradeBand === g ? "selected" : ""}>${g}</option>`)
                  .join("")}
              </select>
            </label>
            <label>Title <input name="title" required value="${actToEdit.title || ""}" placeholder="e.g., Partner Balance Walk" /></label>
            <label>Instructions <textarea name="instructions" required placeholder="Short step-by-step guide">${actToEdit.instructions || ""}</textarea></label>
            <label>Adaptation <textarea name="adaptation" required placeholder="Mobility, pace, or equipment modification">${actToEdit.adaptation || ""}</textarea></label>
            <button type="submit">${editingActivityId ? "Save Activity Changes" : "Add Activity"}</button>
            ${editingActivityId ? `<button type="button" id="cancel-act">Cancel</button>` : ""}
          </form>
        </div>

        <div class="card">
          <h3>${editingModuleId ? "Edit Wellbeing Module" : "Add Wellbeing Module"}</h3>
          <form id="admin-module-form">
            <label>Topic <input name="topic" required value="${modToEdit.topic || ""}" placeholder="e.g., Menstrual Health & Comfort" /></label>
            <label>Teacher intro <textarea name="teacherIntro" required>${modToEdit.teacherIntro || ""}</textarea></label>
            <label>Class activity <textarea name="activity" required>${modToEdit.activity || ""}</textarea></label>
            <label>Reflection question <textarea name="reflectionQuestion" required>${modToEdit.reflectionQuestion || ""}</textarea></label>
            <button type="submit">${editingModuleId ? "Save Module Changes" : "Add Module"}</button>
            ${editingModuleId ? `<button type="button" id="cancel-mod">Cancel</button>` : ""}
          </form>
        </div>

        <div class="card">
          <h3>Teacher Toolkit Live Preview (Auto-Updated)</h3>
          <h4>Activities (${activities.length})</h4>
          <ul class="preview-list">
            ${activities
              .map(
                (a) => `
              <li>
                <strong>${a.title}</strong> (${a.gradeBand}) — ${a.instructions}
                <br /><small>Adaptation: ${a.adaptation}</small>
                <br /><button type="button" data-edit-act="${a.id}">Edit</button>
              </li>`
              )
              .join("")}
          </ul>

          <h4>Wellbeing Modules (${modules.length})</h4>
          <ul class="preview-list">
            ${modules
              .map(
                (m) => `
              <li>
                <strong>${m.topic}</strong> — ${m.teacherIntro}
                <br /><small>Activity: ${m.activity} | Reflection: ${m.reflectionQuestion}</small>
                <br /><button type="button" data-edit-mod="${m.id}">Edit</button>
              </li>`
              )
              .join("")}
          </ul>
        </div>

        <div class="card">
          <h3>Equity Action &amp; Progress Check (Simulated Class-Level Log)</h3>
          <form id="equity-action-form">
            <label>Unequal access gap noticed <input name="gapObserved" required placeholder="e.g., Fewer rackets on court 2" /></label>
            <label>Action recorded <input name="actionTaken" required placeholder="e.g., Rotate gear every 10 minutes" /></label>
            <label>Progress check <input name="progressCheck" required placeholder="e.g., Checked next class — equal access" /></label>
            <button type="submit">Save Action Check</button>
          </form>
          <ul class="preview-list">
            ${actions
              .map((x) => `<li><strong>${x.gapObserved}</strong> → ${x.actionTaken} <em>(${x.progressCheck})</em></li>`)
              .join("")}
          </ul>
        </div>
      </section>
    `;

    container.querySelector("#admin-activity-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const item = {
        id: editingActivityId || `act-${Date.now()}`,
        gradeBand: fd.get("gradeBand").toString().trim(),
        title: fd.get("title").toString().trim(),
        instructions: fd.get("instructions").toString().trim(),
        adaptation: fd.get("adaptation").toString().trim()
      };
      activities = editingActivityId
        ? activities.map((a) => (a.id === editingActivityId ? item : a))
        : [item, ...activities];
      editingActivityId = null;
      saveList(STORAGE_KEYS.activities, activities);
      render("Activity saved — live in the teacher toolkit preview.");
    });

    container.querySelector("#admin-module-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const item = {
        id: editingModuleId || `mod-${Date.now()}`,
        topic: fd.get("topic").toString().trim(),
        teacherIntro: fd.get("teacherIntro").toString().trim(),
        activity: fd.get("activity").toString().trim(),
        reflectionQuestion: fd.get("reflectionQuestion").toString().trim()
      };
      modules = editingModuleId
        ? modules.map((m) => (m.id === editingModuleId ? item : m))
        : [item, ...modules];
      editingModuleId = null;
      saveList(STORAGE_KEYS.modules, modules);
      render("Wellbeing module saved — live in the teacher toolkit preview.");
    });

    container.querySelector("#equity-action-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      actions = [
        {
          id: `action-${Date.now()}`,
          gapObserved: fd.get("gapObserved").toString().trim(),
          actionTaken: fd.get("actionTaken").toString().trim(),
          progressCheck: fd.get("progressCheck").toString().trim()
        },
        ...actions
      ];
      saveList(STORAGE_KEYS.actions, actions);
      render("Class-level action and progress check saved.");
    });

    container.querySelectorAll("[data-edit-act]").forEach((btn) =>
      btn.addEventListener("click", () => {
        editingActivityId = btn.dataset.editAct;
        render();
      })
    );
    container.querySelectorAll("[data-edit-mod]").forEach((btn) =>
      btn.addEventListener("click", () => {
        editingModuleId = btn.dataset.editMod;
        render();
      })
    );
    const cancelAct = container.querySelector("#cancel-act");
    if (cancelAct) cancelAct.addEventListener("click", () => { editingActivityId = null; render(); });
    const cancelMod = container.querySelector("#cancel-mod");
    if (cancelMod) cancelMod.addEventListener("click", () => { editingModuleId = null; render(); });
  }

  render();
}
