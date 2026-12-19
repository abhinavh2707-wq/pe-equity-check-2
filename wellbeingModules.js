// Teacher-Guided Wellbeing Modules
// Educational support only — not medical, nutritional, or counselling advice.
// No student health records are collected or stored.

export const wellbeingDisclaimer =
  "Educational support only — not medical or counselling advice. Do not collect or store student health records. Check with a mentor or cohort staff member if wording or scope is unclear.";

export const wellbeingModules = [
  {
    id: "nutrition",
    title: "Nutrition & Everyday Fuel",
    gradeBands: "Grades 1–10 (age-adapted)",
    teacherIntro:
      "Invite students to think about food as everyday energy for learning and movement rather than labeling foods as 'good' or 'bad.' Keep focus on balance, hydration, and respecting different family meals.",
    activity:
      "Balanced Plate / Fuel Mix Sort: In small groups, students match everyday foods and drinks (grains, fruits/vegetables, proteins, water) to school-day needs like focus or steady energy. Older students (7–10) can note how timing or snacks affect afternoon concentration without dieting talk.",
    reflectionQuestion:
      "What is one simple habit—like drinking water or packing a steady snack—that helps you feel ready for class or PE?"
  },
  {
    id: "mental-health",
    title: "Mental Health & Everyday Stress",
    gradeBands: "Grades 1–10 (age-adapted)",
    teacherIntro:
      "Frame mental wellbeing like physical care: everyone has stress, busy weeks, and shifting moods. Remind students they do not have to share personal stories aloud, and share where trusted school adults can be reached.",
    activity:
      "Reset Menu Cards: Students co-create a shared class list of low-stakes resets (box breathing, stretching, stepping outside, drawing, taking a quiet minute). For Grades 1–3, use feelings faces and one movement; for Grades 7–10, compare short-term distractions vs. supportive routines.",
    reflectionQuestion:
      "Which classroom or after-school reset feels most realistic for you when pressure builds up?"
  },
  {
    id: "menstrual-health",
    title: "Menstrual Health & Comfort",
    gradeBands: "Grades 4–10 (teacher-guided, opt-out friendly)",
    teacherIntro:
      "Introduce menstruation as a normal part of human growth and health so all students—regardless of whether they experience it—understand basic respect and privacy. Clarify discreet access to supplies and bathroom breaks before starting.",
    activity:
      "Myth vs. Fact & Support Check: Working in pairs or anonymously on sticky notes, students sort common misconceptions (e.g., whether movement is forbidden or cycles are 'dirty') from plain facts, then review how a team supports a classmate who needs a break or supplies.",
    reflectionQuestion:
      "How can our class or team make sure asking for a break or supplies feels normal and free of embarrassment?"
  },
  {
    id: "physical-fitness",
    title: "Physical Fitness & Sustainable Movement",
    gradeBands: "Grades 1–10 (age-adapted)",
    teacherIntro:
      "Position fitness around stamina, mobility, confidence, and enjoyment—not speed tests, body comparisons, or rankings. Emphasize pacing and choosing variations that fit how someone feels that day.",
    activity:
      "Choose-Your-Pace Circuit: Set up 4 stations (mobility/stretch, light cardio, balance/core, coordination) with two intensity options at each. Students pick their own pace and note how their body felt before and after.",
    reflectionQuestion:
      "What kind of movement helps you feel steadier or more energized without comparing yourself to anyone else?"
  }
];

export function renderWellbeingSection(container, disclaimer = wellbeingDisclaimer, modules = wellbeingModules) {
  container.innerHTML = `
    <section class="wellbeing-section" aria-label="Teacher-guided wellbeing modules">
      <p class="disclaimer-banner" role="note">${disclaimer}</p>
      <div class="module-grid">
        ${modules
          .map(
            (m) => `
          <article class="module-card">
            <h3>${m.title}</h3>
            <p class="grade-tag">${m.gradeBands}</p>
            <p><strong>Teacher intro:</strong> ${m.teacherIntro}</p>
            <p><strong>Class activity:</strong> ${m.activity}</p>
            <p><strong>Reflection:</strong> ${m.reflectionQuestion}</p>
          </article>
        `
          )
          .join("")}
      </div>
    </section>
  `;
}
