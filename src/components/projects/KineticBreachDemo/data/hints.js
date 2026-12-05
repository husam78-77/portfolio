/**
 * hints.js
 * Predefined progressive ARIA responses for the standalone showcase.
 * Zero external AI calls or API keys — preserves ARIA's clinical, concise voice
 * and 3-level progressive disclosure per objective.
 */

export const ARIA_INTRO =
  'ARIA online. Uplink to server01 established. Start by surveying the system logs or recent login sessions — request guidance whenever you need a bearing.';

export const ARIA_COMPLETION =
  'All primary objectives verified. You confirmed the SSH brute-force attack from 203.0.113.25 and traced the compromise to the `admin` account. Case closed — you may still inspect `/home/admin/.bash_history` for bonus post-login evidence or restart to replay.';

export const ARIA_COMPLETION_WITH_BONUS =
  'Exemplary fieldwork. All primary objectives and post-login reconnaissance artifacts are verified — 203.0.113.25 brute-forced `admin` and enumerated `server01` before disconnecting.';

export const ARIA_STUCK_PREFIX =
  'Pattern analysis detects repeated queries with no new evidence. ';

/**
 * 3 progressive hint levels per objective (1 = minimal, 2 = directional, 3 = specific).
 */
export const OBJECTIVE_HINTS = {
  investigation_summary: {
    1: 'Authentication events on Ubuntu systems are recorded in system log files. Locate where login records are stored and inspect whether any attempt succeeded.',
    2: 'Check `/var/log` for authentication logs, or inspect recent login sessions. Look for both repeated password failures and an accepted login.',
    3: 'Inspect `/var/log/auth.log` with `cat` or filter it with `grep -i accepted /var/log/auth.log` (or run `last`) to verify the breach.',
  },
  identify_source: {
    1: 'Every SSH failure and accepted login records the originating network address. Correlate the burst of failures to isolate the external source.',
    2: 'Search inside the authentication log for the external IP address appearing across the 02:10–02:12 window, rather than internal `192.168.x.x` traffic.',
    3: 'Filter the authentication log for the attacker IP `203.0.113.25` using `grep 203.0.113.25 /var/log/auth.log` to isolate its full timeline.',
  },
  identify_account: {
    1: 'Once an external host authenticates successfully, determine which local user account was accessed and check its home directory for traces.',
    2: 'Filter the authentication log for the compromised username, or list hidden files inside that user’s home directory using `ls -la`.',
    3: 'Run `grep admin /var/log/auth.log` or inspect `/home/admin/.bash_history` with `cat` to confirm the compromised account and post-login commands.',
  },
};

export const LEVEL_LABELS = {
  1: 'LEVEL 1 · CLASSIFIED',
  2: 'LEVEL 2 · RESTRICTED',
  3: 'LEVEL 3 · SENSITIVE',
};
