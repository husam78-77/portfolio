/**
 * scoringEngine.js
 * Lightweight, deterministic scoring system for the portfolio showcase.
 *
 * Score breakdown (0–100):
 *   - Evidence & Objectives (up to 100 pts):
 *       4 required discoveries = 90 pts total (20 + 25 + 25 + 20)
 *       1 bonus discovery (POST_LOGIN_ACTIVITY_CONFIRMED) = +10 pts
 *   - Hint penalty: -3 pts per ARIA hint requested (only applied when score > 0,
 *     never drops below 0).
 */

export function calculateScore({ discoveries, unlockedKeys, hintsUsed = 0 }) {
  const unlockedSet = new Set(unlockedKeys);

  const earnedPoints = discoveries
    .filter((d) => unlockedSet.has(d.key))
    .reduce((sum, d) => sum + (d.points || 0), 0);

  const maxPoints = discoveries.reduce((sum, d) => sum + (d.points || 0), 0) || 100;
  const hintPenalty = hintsUsed * 3;
  const score = Math.max(0, Math.min(maxPoints, earnedPoints - hintPenalty));

  return {
    score,
    maxPoints,
    earnedPoints,
    hintPenalty,
    grade: getGrade(score),
  };
}

export function getGrade(score) {
  if (score >= 90) return 'S';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  return 'D';
}
