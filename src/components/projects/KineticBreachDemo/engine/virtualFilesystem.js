/**
 * virtualFilesystem.js
 * Deterministic in-memory Linux virtual filesystem executor.
 * Never touches the host OS or host filesystem.
 */

import {
  normalizePath,
  resolvePath,
  getParentPath,
} from './commandParser.js';

const UID_MAP = {
  root: { uid: 0, gid: 0 },
  syslog: { uid: 101, gid: 103 },
  adm: { uid: 4, gid: 4 },
  admin: { uid: 1001, gid: 1001 },
  developer: { uid: 1000, gid: 1000 },
  investigator: { uid: 1002, gid: 1002 },
  shadow: { uid: 42, gid: 42 },
};

function hasFlag(flags, char) {
  return flags.some((f) => f.startsWith('-') && !f.startsWith('--') && f.slice(1).includes(char));
}

function getEntry(virtualFiles, absPath) {
  const norm = normalizePath(absPath);
  return virtualFiles.find((f) => normalizePath(f.path) === norm) || null;
}

function isDirectoryPath(virtualFiles, absPath) {
  const norm = normalizePath(absPath);
  if (norm === '/') return true;
  const entry = getEntry(virtualFiles, norm);
  if (entry) return entry.type === 'directory';
  const prefix = norm + '/';
  return virtualFiles.some((f) => normalizePath(f.path).startsWith(prefix));
}

function getByteSize(entry) {
  if (entry.type === 'directory') return 4096;
  return new TextEncoder().encode(entry.content || '').length;
}

function permissionsToOctal(perms = '-rw-r--r--') {
  const map = { r: 4, w: 2, x: 1, '-': 0 };
  const body = perms.slice(1);
  if (body.length !== 9) return '0644';
  const d1 = (map[body[0]] || 0) + (map[body[1]] || 0) + (map[body[2]] || 0);
  const d2 = (map[body[3]] || 0) + (map[body[4]] || 0) + (map[body[5]] || 0);
  const d3 = (map[body[6]] || 0) + (map[body[7]] || 0) + (map[body[8]] || 0);
  return `0${d1}${d2}${d3}`;
}

function matchesWildcard(name, pattern) {
  if (!pattern || !name) return false;
  if (!pattern.includes('*')) return name.toLowerCase().includes(pattern.toLowerCase());
  const parts = pattern.toLowerCase().split('*');
  let pos = 0;
  const lower = name.toLowerCase();
  for (const part of parts) {
    if (!part) continue;
    const found = lower.indexOf(part, pos);
    if (found === -1) return false;
    pos = found + part.length;
  }
  return true;
}

// ── Command Handlers ────────────────────────────────────────────────────────

function handleLs(parsed, virtualFiles, currentPath) {
  const showAll = hasFlag(parsed.flags, 'a');
  const longFormat = hasFlag(parsed.flags, 'l');
  const rawTarget = parsed.target;
  const targetPath = resolvePath(rawTarget, currentPath);
  const norm = normalizePath(targetPath);

  const exactEntry = getEntry(virtualFiles, norm);
  if (exactEntry && exactEntry.type === 'file') {
    if (!longFormat) return exactEntry.name;
    return formatLongLine(exactEntry);
  }

  if (!isDirectoryPath(virtualFiles, norm)) {
    return `ls: cannot access '${rawTarget || norm}': No such file or directory`;
  }

  const children = virtualFiles
    .filter((f) => getParentPath(f.path) === norm && normalizePath(f.path) !== norm)
    .filter((f) => showAll || !f.name.startsWith('.'))
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'directory' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

  if (longFormat) {
    const lines = [];
    if (showAll) {
      const dirEntry = exactEntry || {
        name: '.',
        type: 'directory',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        group: 'root',
        modified: 'Jul 17 01:40',
      };
      lines.push(formatLongLine({ ...dirEntry, name: '.' }));
      lines.push(
        formatLongLine({
          name: '..',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          modified: 'Jul 17 01:40',
        })
      );
    }
    children.forEach((child) => lines.push(formatLongLine(child)));
    const totalBlocks = Math.max(4, lines.length * 4);
    return [`total ${totalBlocks}`, ...lines].join('\r\n');
  }

  if (children.length === 0) {
    return '\x1b[90m(empty directory — try `ls -la` to check hidden files)\x1b[0m';
  }

  return children
    .map((c) => (c.type === 'directory' ? `\x1b[35m${c.name}/\x1b[0m` : c.name))
    .join('  ');
}

function formatLongLine(entry) {
  const perms = entry.permissions || (entry.type === 'directory' ? 'drwxr-xr-x' : '-rw-r--r--');
  const links = entry.type === 'directory' ? '2' : '1';
  const owner = (entry.owner || 'root').padEnd(12);
  const group = (entry.group || 'root').padEnd(12);
  const size = String(getByteSize(entry)).padStart(5);
  const modified = entry.modified || 'Jul 17 02:00';
  const name = entry.type === 'directory' ? `\x1b[35m${entry.name}\x1b[0m` : entry.name;
  return `${perms} ${links} ${owner} ${group} ${size} ${modified} ${name}`;
}

function handleCd(parsed, virtualFiles, currentPath) {
  const target = parsed.target;
  if (!target || target === '~') {
    return { output: '', nextPath: '/' };
  }

  const resolved = resolvePath(target, currentPath);
  const exactEntry = getEntry(virtualFiles, resolved);
  if (exactEntry && exactEntry.type !== 'directory') {
    return { output: `bash: cd: ${target}: Not a directory`, nextPath: currentPath };
  }

  if (!isDirectoryPath(virtualFiles, resolved)) {
    return { output: `bash: cd: ${target}: No such file or directory`, nextPath: currentPath };
  }

  return { output: '', nextPath: resolved };
}

function handleCat(parsed, virtualFiles, currentPath) {
  if (!parsed.target) return 'cat: missing file operand';
  const resolved = resolvePath(parsed.target, currentPath);
  const entry = getEntry(virtualFiles, resolved);

  if (!entry) return `cat: ${parsed.target}: No such file or directory`;
  if (entry.type === 'directory') return `cat: ${parsed.target}: Is a directory`;
  if (!entry.content) return '\x1b[90m(empty file)\x1b[0m';

  return entry.content.replace(/\n/g, '\r\n');
}

function handleGrep(parsed, virtualFiles, currentPath) {
  const { positional, flags } = parsed;
  if (positional.length < 2) {
    return 'Usage: grep [-i] [-n] [-v] [-r] <pattern> <file|dir>';
  }

  const pattern = positional[0];
  const targetArg = positional[positional.length - 1];
  const targetPath = resolvePath(targetArg, currentPath);
  const normTarget = normalizePath(targetPath);

  const ignoreCase = hasFlag(flags, 'i');
  const lineNums = hasFlag(flags, 'n');
  const invert = hasFlag(flags, 'v');
  const recursive = hasFlag(flags, 'r') || hasFlag(flags, 'R');

  const matches = (line) => {
    const hay = ignoreCase ? line.toLowerCase() : line;
    const needle = ignoreCase ? pattern.toLowerCase() : pattern;
    const hit = hay.includes(needle);
    return invert ? !hit : hit;
  };

  const highlight = (line) => {
    if (invert || !pattern) return line;
    const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escaped})`, ignoreCase ? 'gi' : 'g');
    return line.replace(re, '\x1b[1;35m$1\x1b[0m');
  };

  const fmt = (line, idx, filePath, showFile) =>
    `${showFile ? `\x1b[36m${filePath}\x1b[0m:` : ''}${lineNums ? `\x1b[33m${idx + 1}\x1b[0m:` : ''}${highlight(line)}`;

  if (recursive || isDirectoryPath(virtualFiles, normTarget)) {
    if (!recursive && isDirectoryPath(virtualFiles, normTarget)) {
      return `grep: ${targetArg}: Is a directory (use -r to search recursively)`;
    }
    const prefix = normTarget === '/' ? '/' : normTarget + '/';
    const files = virtualFiles.filter(
      (f) => f.type === 'file' && (normalizePath(f.path) === normTarget || normalizePath(f.path).startsWith(prefix))
    );
    if (files.length === 0) {
      return `grep: ${targetArg}: No such file or directory`;
    }
    const results = [];
    files.forEach((file) => {
      (file.content || '').split('\n').forEach((line, idx) => {
        if (matches(line)) results.push(fmt(line, idx, file.path, true));
      });
    });
    return results.length > 0 ? results.join('\r\n') : `\x1b[90m(no matches for '${pattern}')\x1b[0m`;
  }

  const file = getEntry(virtualFiles, normTarget);
  if (!file) return `grep: ${targetArg}: No such file or directory`;

  const results = [];
  (file.content || '').split('\n').forEach((line, idx) => {
    if (matches(line)) results.push(fmt(line, idx, file.path, false));
  });
  return results.length > 0 ? results.join('\r\n') : `\x1b[90m(no matches for '${pattern}')\x1b[0m`;
}

function handleFind(parsed, virtualFiles, currentPath) {
  const { args } = parsed;

  // Separate find path from -name / -type option values
  let rawPath = currentPath;
  if (args[0] && !args[0].startsWith('-')) {
    rawPath = args[0];
  }

  const searchPath = resolvePath(rawPath, currentPath);
  const normRoot = normalizePath(searchPath);

  if (!isDirectoryPath(virtualFiles, normRoot) && !getEntry(virtualFiles, normRoot)) {
    return `find: '${rawPath}': No such file or directory`;
  }

  const nameIdx = args.indexOf('-name');
  const nameFilter = nameIdx !== -1 && args[nameIdx + 1] ? args[nameIdx + 1] : null;

  const typeIdx = args.indexOf('-type');
  const typeFilter = typeIdx !== -1 && args[typeIdx + 1] ? args[typeIdx + 1] : null;

  const prefix = normRoot === '/' ? '/' : normRoot + '/';
  let entries = virtualFiles.filter((f) => {
    const fp = normalizePath(f.path);
    return fp === normRoot || fp.startsWith(prefix);
  });

  if (typeFilter === 'd') {
    entries = entries.filter((f) => f.type === 'directory');
  } else if (typeFilter === 'f') {
    entries = entries.filter((f) => f.type === 'file');
  }

  if (nameFilter) {
    entries = entries.filter((f) => matchesWildcard(f.name, nameFilter));
  }

  if (entries.length === 0) {
    return nameFilter
      ? `\x1b[90m(no matches for '${nameFilter}' under ${rawPath})\x1b[0m`
      : `\x1b[90m(no files found under ${rawPath})\x1b[0m`;
  }

  return entries
    .map((e) => e.path)
    .sort()
    .join('\r\n');
}

function handleLast(parsed, lastRecords) {
  const userFilter = parsed.positional[0]?.toLowerCase();
  if (!userFilter) {
    return lastRecords.join('\r\n');
  }

  const filtered = lastRecords.filter(
    (line) => line.toLowerCase().startsWith(userFilter) || line.startsWith('wtmp begins') || line === ''
  );
  return filtered.join('\r\n');
}

function handleHistory(commandHistory) {
  if (!commandHistory || commandHistory.length === 0) {
    return '\x1b[90m(no commands recorded yet)\x1b[0m';
  }
  return commandHistory
    .map((entry, idx) => `  ${String(idx + 1).padStart(4)}  ${entry.command}`)
    .join('\r\n');
}

function handleStat(parsed, virtualFiles, currentPath) {
  if (!parsed.target) return 'stat: missing operand';
  const resolved = resolvePath(parsed.target, currentPath);
  const norm = normalizePath(resolved);

  const entry =
    norm === '/'
      ? {
          name: '/',
          path: '/',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          mtimeIso: '2026-07-17 01:40:12.000000000 +0000',
        }
      : getEntry(virtualFiles, norm);

  if (!entry) return `stat: cannot statx '${parsed.target}': No such file or directory`;

  const size = getByteSize(entry);
  const blocks = Math.ceil(size / 512) || 0;
  const octal = permissionsToOctal(entry.permissions);
  const ownerMeta = UID_MAP[entry.owner] || { uid: 0, gid: 0 };
  const groupMeta = UID_MAP[entry.group] || ownerMeta;
  const typeLabel = entry.type === 'directory' ? 'directory' : size === 0 ? 'regular empty file' : 'regular file';
  const inode = 131000 + Math.abs(entry.path.split('').reduce((acc, c) => acc + c.charCodeAt(0) * 17, 0)) % 9000;
  const ts = entry.mtimeIso || '2026-07-17 02:14:09.000000000 +0000';

  return [
    `  File: ${entry.path}`,
    `  Size: ${String(size).padEnd(10)} Blocks: ${String(blocks).padEnd(10)} IO Block: 4096   ${typeLabel}`,
    `Device: 801h/2049d  Inode: ${inode}    Links: ${entry.type === 'directory' ? 2 : 1}`,
    `Access: (${octal}/${entry.permissions})  Uid: (${String(ownerMeta.uid).padStart(4)}/${entry.owner.padStart(8)})   Gid: (${String(groupMeta.gid).padStart(4)}/${entry.group.padStart(8)})`,
    `Access: ${ts}`,
    `Modify: ${ts}`,
    `Change: ${ts}`,
  ].join('\r\n');
}

function buildHelp() {
  return [
    '\x1b[1;35mKINETIC BREACH // AVAILABLE COMMANDS\x1b[0m',
    '  \x1b[36mls [-la] [path]\x1b[0m              List directory contents (-la shows hidden files & metadata)',
    '  \x1b[36mcd [path]\x1b[0m                    Change working directory (supports .., ~, relative/absolute)',
    '  \x1b[36mpwd\x1b[0m                          Print current working directory',
    '  \x1b[36mcat <file>\x1b[0m                   Display file contents',
    '  \x1b[36mgrep [-i|-n|-v|-r] <p> <f>\x1b[0m   Search for text patterns inside files or directories',
    '  \x1b[36mfind [path] [-name p]\x1b[0m        Locate files and directories across the filesystem',
    '  \x1b[36mlast [user]\x1b[0m                  Show recent login sessions from wtmp records',
    '  \x1b[36mstat <path>\x1b[0m                  Inspect file metadata, permissions, and timestamps',
    '  \x1b[36mhistory\x1b[0m                      Display session command history',
    '  \x1b[36mclear\x1b[0m                        Clear terminal screen',
    '  \x1b[36mhelp\x1b[0m                         Show this command reference',
  ].join('\r\n');
}

/**
 * Execute a parsed valid command against the in-memory virtual filesystem.
 * @returns {{ output: string, nextPath: string, clear?: boolean }}
 */
export function executeVfsCommand({ parsed, virtualFiles, currentPath, commandHistory, lastRecords }) {
  switch (parsed.command) {
    case 'ls':
      return { output: handleLs(parsed, virtualFiles, currentPath), nextPath: currentPath };
    case 'cd':
      return handleCd(parsed, virtualFiles, currentPath);
    case 'pwd':
      return { output: currentPath, nextPath: currentPath };
    case 'cat':
      return { output: handleCat(parsed, virtualFiles, currentPath), nextPath: currentPath };
    case 'grep':
      return { output: handleGrep(parsed, virtualFiles, currentPath), nextPath: currentPath };
    case 'find':
      return { output: handleFind(parsed, virtualFiles, currentPath), nextPath: currentPath };
    case 'last':
      return { output: handleLast(parsed, lastRecords), nextPath: currentPath };
    case 'history':
      return { output: handleHistory(commandHistory), nextPath: currentPath };
    case 'stat':
      return { output: handleStat(parsed, virtualFiles, currentPath), nextPath: currentPath };
    case 'clear':
      return { output: '', nextPath: currentPath, clear: true };
    case 'help':
      return { output: buildHelp(), nextPath: currentPath };
    default:
      return { output: `bash: ${parsed.command}: command not found`, nextPath: currentPath };
  }
}
