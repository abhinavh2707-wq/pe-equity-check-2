// toolkitData.js — Separated sample toolkit activities & simulated class effort records (no PII, no student rankings)
export const TOOLKIT_STORAGE_KEY = "pe_activity_toolkit_v1";

export const DEFAULT_TOOLKIT_STATE = {
  meta: {
    project: "Team Thunderbolt · PROJ/TS5327",
    dataStatus: "Simulated aggregate class records - not real school data",
    privacyRule: "No student names, IDs, rankings, or individual comparisons.",
    suppressionMin: 5
  },
  activities: [
    {
      id: "act-1-3-colors",
      gradeBand: "1-3",
      title: "Color-Zone Movement Quest",
      durationMin: 20,
      focus: "Spatial awareness & cooperative pacing",
      steps: [
        "Place four colored cones around the play area as safe stations.",
        "Invite learners to travel between zones at their own comfortable pace (walk, skip, hop, or roll).",
        "Pause every 3 minutes for a group wave and a quick hydration check.",
        "Finish with a shared stretch circle where everyone names one thing they tried."
      ],
      adaptations: {
        ability: "Allow partner-guided travel, seated/wheelchair movement lanes, or visual color cards instead of verbal cues.",
        fitness: "Shorten travel distances, offer rest benches at every cone, or let learners choose low-impact patterns."
      },
      reflectionPrompt: "Which movement felt fun for your whole group today?"
    },
    {
      id: "act-4-6-relay",
      gradeBand: "4-6",
      title: "Shared-Goal Pass & Rotate",
      durationMin: 25,
      focus: "Teamwork, turn-taking & inclusive equipment use",
      steps: [
        "Form mixed-size groups of 5–7 with one kit of balls, beanbags, or hoops per group.",
        "Set a class target (for example, 30 smooth passes) rather than a race against other teams.",
        "Rotate the kit-holder and space-marker roles every 2 minutes so no one stays on the edge.",
        "Adjust the target up or down together at the midpoint if everyone is comfortable."
      ],
      adaptations: {
        ability: "Use larger/softer targets, allow bounce passes or two-hand catches, and pair optional peer spotters.",
        fitness: "Insert walking recovery laps between bursts and keep active circles compact to cut waiting time."
      },
      reflectionPrompt: "How did your group adjust the goal so everyone stayed involved?"
    },
    {
      id: "act-7-10-roles",
      gradeBand: "7-10",
      title: "Co-Designed Circuit & Leadership Roster",
      durationMin: 35,
      focus: "Strategy, shared leadership & self-paced conditioning",
      steps: [
        "Set up 5 stations covering balance, agility, coordination, core stability, and team tactics.",
        "Rotate captain, timer, equipment-check, and encourager roles on a visible board every round.",
        "Run 90-second work intervals with 45-second resets; groups choose their own circuit order.",
        "Close with a 3-minute cool-down debrief focused on strategy tweaks and improvement."
      ],
      adaptations: {
        ability: "Provide tiered station cards (foundational, standard, extended) and seated/modified equivalents at every stop.",
        fitness: "Let learners self-select RPE (effort) levels or swap high-output rounds for mobility/tactical planning."
      },
      reflectionPrompt: "What change in roles or pacing helped your group communicate better?"
    }
  ],
  effortRecords: [
    {
      id: "eff-1",
      gradeBand: "1-3",
      activityId: "act-1-3-colors",
      classGroupSize: 24,
      recognitionType: "Effort",
      summaryNote: "Whole class kept moving with self-paced hops and used rest cones without hesitation.",
      date: "2026-12-10",
      isSimulated: true
    },
    {
      id: "eff-2",
      gradeBand: "4-6",
      activityId: "act-4-6-relay",
      classGroupSize: 28,
      recognitionType: "Teamwork",
      summaryNote: "Groups lowered pass targets early to include quieter peers and rotated kits cleanly.",
      date: "2026-12-14",
      isSimulated: true
    },
    {
      id: "eff-3",
      gradeBand: "7-10",
      activityId: "act-7-10-roles",
      classGroupSize: 26,
      recognitionType: "Improvement",
      summaryNote: "Rostered timer and encourager roles doubled feedback exchanges compared to last week.",
      date: "2026-12-18",
      isSimulated: true
    }
  ]
};

export function loadToolkitState() {
  try {
    const raw = localStorage.getItem(TOOLKIT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_TOOLKIT_STATE);
  } catch {
    return structuredClone(DEFAULT_TOOLKIT_STATE);
  }
}

export function saveToolkitState(state) {
  localStorage.setItem(TOOLKIT_STORAGE_KEY, JSON.stringify(state));
}

export function resetToolkitState() {
  localStorage.removeItem(TOOLKIT_STORAGE_KEY);
  return structuredClone(DEFAULT_TOOLKIT_STATE);
}
