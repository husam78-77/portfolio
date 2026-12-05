/**
 * commandParser.js
 * Pure, deterministic terminal command parser ported from KINETIC BREACH's
 * backend/utils/terminalParser.js and adapted for the standalone demo.
 *
 * Supported commands:
 *   help, ls, cd, pwd, cat, grep, find, last, history, clear, stat
 */

export const SUPPORTED_COMMANDS = [
  'help',
  'ls',
  'cd',
  'pwd',
  'cat',
  'grep',
  'find',
  'last',
  'history',
  'clear',
  'stat',
];

/**
 * Tokenize raw terminal input while respecting single and double quotes.
 */
export function tokenize(input) {
  const tokens = [];
  let current = '';
  let inSingle = false;
  let inDouble = false;

  const flush = () => {
    if (current.length > 0) {
      tokens.push(current);
      current = '';
    }
  };

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      continue;
    }
    if (/\s/.test(ch) && !inSingle && !inDouble) {
      flush();
      continue;
    }
    current += ch;
  }

  flush();
  return tokens;
}

/**
 * Normalize a POSIX virtual path (collapse //, trim trailing /).
 */
export function normalizePath(path) {
  if (!path) return '/';
  return path.replace(/\/+/g, '/').replace(/\/$/, '') || '/';
}

/**
 * Resolve `.` and `..` segments in an absolute path.
 */
export function resolveAbsPath(absPath) {
  const parts = absPath.split('/').filter(Boolean);
  const stack = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') stack.pop();
    else stack.push(part);
  }
  return '/' + stack.join('/') || '/';
}

/**
 * Resolve relative, absolute, `.`, `..`, and `~` paths against currentPath.
 */
export function resolvePath(target, currentPath = '/') {
  if (!target) return normalizePath(currentPath);
  const expanded =
    target === '~'
      ? '/'
      : target.startsWith('~/')
        ? '/' + target.slice(2)
        : target;

  if (expanded.startsWith('/')) {
    return resolveAbsPath(normalizePath(expanded));
  }
  const base = currentPath === '/' ? '' : normalizePath(currentPath);
  return resolveAbsPath(normalizePath(`${base}/${expanded}`));
}

export function getParentPath(filePath) {
  const n = normalizePath(filePath);
  if (n === '/') return '/';
  const idx = n.lastIndexOf('/');
  return idx === 0 ? '/' : n.slice(0, idx);
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

function getSuggestion(unknownCommand) {
  let best = null;
  let bestDist = Infinity;
  const lower = unknownCommand.toLowerCase();
  for (const cmd of SUPPORTED_COMMANDS) {
    const dist = levenshtein(lower, cmd);
    if (dist < bestDist && dist <= 2) {
      bestDist = dist;
      best = cmd;
    }
  }
  return best ? `Did you mean '${best}'?` : null;
}

/**
 * Parse a raw input string into a structured command object.
 */
export function parseCommand(rawInput) {
  if (!rawInput || typeof rawInput !== 'string') {
    return { valid: false, error: 'EMPTY_INPUT', raw: '' };
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, error: 'EMPTY_INPUT', raw: '' };
  }

  const tokens = tokenize(trimmed);
  if (tokens.length === 0) {
    return { valid: false, error: 'EMPTY_INPUT', raw: '' };
  }

  const command = tokens[0].toLowerCase();
  const args = tokens.slice(1);
  const flags = args.filter((a) => a.startsWith('-'));
  const positional = args.filter((a) => !a.startsWith('-'));
  const target = positional.length > 0 ? positional[positional.length - 1] : null;

  if (!SUPPORTED_COMMANDS.includes(command)) {
    return {
      valid: false,
      error: 'UNKNOWN_COMMAND',
      command,
      suggestion: getSuggestion(command),
      raw: trimmed,
    };
  }

  return {
    valid: true,
    command,
    args,
    flags,
    positional,
    target,
    raw: trimmed,
  };
}

export function buildErrorOutput(parsed) {
  if (parsed.error === 'EMPTY_INPUT') return '';
  if (parsed.error === 'UNKNOWN_COMMAND') {
    const hint = parsed.suggestion ? `\r\n\x1b[90m${parsed.suggestion} (Type 'help' for available commands)\x1b[0m` : "\r\n\x1b[90mType 'help' to see available commands.\x1b[0m";
    return `\x1b[31mbash: ${parsed.command}: command not found\x1b[0m${hint}`;
  }
  return '\x1b[31mbash: invalid command\x1b[0m';
}
