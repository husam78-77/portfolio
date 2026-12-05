/**
 * investigationEngine.js
 * Pure, content-driven discovery and objective evaluation engine ported
 * directly from KINETIC BREACH's discoveryEngine.js and objectiveEngine.js.
 */

import { normalizePath, resolvePath } from './commandParser.js';

function resolveCommandTarget(parsed, currentPath) {
  if (!parsed.target) return normalizePath(currentPath);
  return normalizePath(resolvePath(parsed.target, currentPath));
}

function getSearchTerm(parsed) {
  if (parsed.command === 'grep') return (parsed.positional[0] || '').toLowerCase();
  return null;
}

function matchesTrigger(parsed, trigger, currentPath) {
  if (parsed.command !== trigger.command) return false;

  if (trigger.patternContains) {
    const term = getSearchTerm(parsed);
    if (!term || !term.includes(trigger.patternContains.toLowerCase())) {
      return false;
    }
    if (trigger.targetPath) {
      const resolved = resolveCommandTarget(parsed, currentPath);
      return resolved === normalizePath(trigger.targetPath);
    }
    return true;
  }

  if (trigger.targetPath) {
    const resolved = resolveCommandTarget(parsed, currentPath);
    return resolved === normalizePath(trigger.targetPath);
  }

  // Bare command trigger (e.g. `last`)
  return true;
}

/**
 * Evaluate a parsed command against all scenario discoveries.
 * Returns only newly unlocked discoveries (idempotent across any order).
 */
export function matchDiscoveries(parsed, discoveries, unlockedKeys, currentPath) {
  if (!parsed?.valid || !discoveries?.length) return [];

  const unlockedSet = new Set(unlockedKeys);
  const newlyUnlocked = [];

  for (const discovery of discoveries) {
    if (unlockedSet.has(discovery.key)) continue;
    const triggers = discovery.triggers || [];
    if (triggers.some((t) => matchesTrigger(parsed, t, currentPath))) {
      newlyUnlocked.push(discovery);
    }
  }

  return newlyUnlocked;
}

/**
 * Resolve which objectives are complete given the currently unlocked discovery keys.
 */
export function resolveCompletedObjectives(objectives, unlockedKeys) {
  const unlockedSet = new Set(unlockedKeys);
  return objectives
    .filter((obj) => {
      const required = obj.requiredDiscoveries || [];
      return required.length > 0 && required.every((key) => unlockedSet.has(key));
    })
    .map((obj) => obj.id);
}

/**
 * Calculate overall objective completion percentage (0–100).
 */
export function calculateCompletionPercent(objectives, completedObjectiveIds) {
  if (!objectives?.length) return 0;
  return Math.round((completedObjectiveIds.length / objectives.length) * 100);
}
