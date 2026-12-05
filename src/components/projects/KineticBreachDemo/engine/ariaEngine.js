/**
 * ariaEngine.js
 * Deterministic, hardcoded ARIA assistant engine.
 * Selects progressive Level 1 → 2 → 3 hints for the next incomplete objective,
 * detects simple command repetition, and provides a completion summary.
 *
 * Zero external AI APIs or API keys.
 */

import {
  ARIA_COMPLETION,
  ARIA_COMPLETION_WITH_BONUS,
  ARIA_STUCK_PREFIX,
  LEVEL_LABELS,
  OBJECTIVE_HINTS,
} from '../data/hints.js';

export const MAX_HINT_LEVEL = 3;

/**
 * Detect if the user has repeated the same unmatched command recently.
 */
function isRepeatingUnmatched(commandHistory) {
  if (!commandHistory || commandHistory.length < 3) return false;
  const recent = commandHistory.slice(-4).filter((c) => !c.matched);
  if (recent.length < 3) return false;
  const counts = {};
  for (const item of recent) {
    const base = (item.command || '').trim().toLowerCase();
    counts[base] = (counts[base] || 0) + 1;
    if (counts[base] >= 2) return true;
  }
  return false;
}

/**
 * Resolve the next ARIA hint based on current investigation state.
 *
 * @param {object} params
 * @param {Array}  params.objectives
 * @param {Array}  params.completedObjectiveIds
 * @param {Array}  params.unlockedDiscoveryKeys
 * @param {Object} params.hintLevelsByObjective - { [objectiveId]: number (0..3) }
 * @param {Array}  params.commandHistory
 */
export function resolveAriaHint({
  objectives,
  completedObjectiveIds,
  unlockedDiscoveryKeys,
  hintLevelsByObjective,
  commandHistory,
}) {
  const completedSet = new Set(completedObjectiveIds);
  const nextObjective = objectives.find((obj) => !completedSet.has(obj.id));

  if (!nextObjective) {
    const hasBonus = unlockedDiscoveryKeys.includes('POST_LOGIN_ACTIVITY_CONFIRMED');
    return {
      objectiveId: null,
      objectiveTitle: 'Investigation Complete',
      level: null,
      levelLabel: 'MISSION VERIFIED',
      text: hasBonus ? ARIA_COMPLETION_WITH_BONUS : ARIA_COMPLETION,
      nextLevelsMap: hintLevelsByObjective,
      isComplete: true,
    };
  }

  const currentLevel = hintLevelsByObjective[nextObjective.id] || 0;
  const nextLevel = Math.min(currentLevel + 1, MAX_HINT_LEVEL);
  const objectiveBank = OBJECTIVE_HINTS[nextObjective.id] || {};
  const baseHint = objectiveBank[nextLevel] || objectiveBank[MAX_HINT_LEVEL] || 'Inspect `/var/log/auth.log` for suspicious SSH activity.';

  const prefix = isRepeatingUnmatched(commandHistory) ? ARIA_STUCK_PREFIX : '';

  return {
    objectiveId: nextObjective.id,
    objectiveTitle: nextObjective.title,
    level: nextLevel,
    levelLabel: LEVEL_LABELS[nextLevel] || `LEVEL ${nextLevel}`,
    text: `${prefix}${baseHint}`,
    nextLevelsMap: {
      ...hintLevelsByObjective,
      [nextObjective.id]: nextLevel,
    },
    isComplete: false,
  };
}
