/**
 * useDemoTerminal.js
 * Standalone xterm.js terminal hook adapted from KINETIC BREACH's useTerminal.js.
 *
 * Features preserved:
 * - Full inline cursor editing (Left/Right/Home/End/Backspace/Delete/Ctrl+C)
 * - Local command history navigation (Up/Down)
 * - Context-aware Tab completion (command names + virtual filesystem paths)
 * - Single-line and multi-line clipboard paste
 * - FitAddon + ResizeObserver responsive layout
 * - Zero network / backend dependencies — runs entirely through onExecuteCommand
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import {
  SUPPORTED_COMMANDS,
  normalizePath,
  resolvePath,
  getParentPath,
} from '../engine/commandParser';

function getPromptInline(path) {
  const display = path === '/' ? '~' : path;
  return `\x1b[1;35minvestigator@server01\x1b[0m:\x1b[36m${display}\x1b[0m$ `;
}

function getPrompt(path) {
  return `\r\n${getPromptInline(path)}`;
}

function printWelcomeBanner(term) {
  const isCompact = term.cols < 68;
  const lines = isCompact
    ? [
        '\x1b[1;35mKINETIC BREACH\x1b[0m \x1b[36m// FORENSIC SHELL\x1b[0m',
        '\x1b[90mHost: \x1b[0mserver01 \x1b[90m(Ubuntu 22.04.4 LTS)\x1b[0m',
        '\x1b[90mType \x1b[36mhelp\x1b[90m or \x1b[36mls /var/log\x1b[90m to start.\x1b[0m',
      ]
    : [
        '\x1b[1;35m  _  _____ _   _ _____ _____ ___ ____   ____  ____  _____    _    ____ _   _\x1b[0m',
        '\x1b[1;35m | |/ /_ _| \\ | | ____|_   _|_ _/ ___| | __ )|  _ \\| ____|  / \\  / ___| | | |\x1b[0m',
        '\x1b[36m | \' / | ||  \\| |  _|   | |  | | |     |  _ \\| |_) |  _|   / _ \\| |   | |_| |\x1b[0m',
        '\x1b[36m | . \\ | || |\\  | |___  | |  | | |___  | |_) |  _ <| |___ / ___ \\ |___|  _  |\x1b[0m',
        '\x1b[90m |_|\\_\\___|_| \\_|_____| |_| |___\\____| |____/|_| \\_\\_____/_/   \\_\\____|_| |_|\x1b[0m',
        '',
        '\x1b[90mConnected to \x1b[0mserver01\x1b[90m (Ubuntu 22.04.4 LTS) // Simulated Forensic Shell\x1b[0m',
        '\x1b[90mType \x1b[36mhelp\x1b[90m to list commands, or \x1b[36mls /var/log\x1b[90m to start inspecting logs.\x1b[0m',
      ];
  lines.forEach((line) => term.writeln(line));
}

export function useDemoTerminal({ virtualFiles, resetCount, onExecuteCommand }) {
  const containerRef = useRef(null);
  const xtermRef = useRef(null);
  const fitAddonRef = useRef(null);

  const inputBufferRef = useRef('');
  const cursorPosRef = useRef(0); // distance from end of buffer
  const currentPathRef = useRef('/');
  const localHistoryRef = useRef([]);
  const historyIdxRef = useRef(-1);
  const savedInputRef = useRef('');

  const onExecuteRef = useRef(onExecuteCommand);
  const virtualFilesRef = useRef(virtualFiles);
  onExecuteRef.current = onExecuteCommand;
  virtualFilesRef.current = virtualFiles;

  const [isReady, setIsReady] = useState(false);

  const redrawLine = useCallback((term) => {
    const buf = inputBufferRef.current;
    const pos = cursorPosRef.current;
    term.write('\r\x1b[2K');
    term.write(getPromptInline(currentPathRef.current));
    term.write(buf);
    if (pos > 0) {
      term.write(`\x1b[${pos}D`);
    }
  }, []);

  const submitCommand = useCallback((cmd, term) => {
    const trimmed = cmd.trim();
    if (!trimmed) {
      term.write(getPrompt(currentPathRef.current));
      return;
    }

    localHistoryRef.current.push(trimmed);

    const result = onExecuteRef.current(trimmed);

    if (result?.nextPath) {
      currentPathRef.current = result.nextPath;
    }

    if (result?.clear) {
      term.clear();
      term.write(getPromptInline(currentPathRef.current));
      return;
    }

    if (result?.output) {
      const lines = result.output.split('\r\n');
      lines.forEach((line) => term.writeln('\r' + line));
    }

    if (result?.newDiscoveries?.length > 0) {
      result.newDiscoveries.forEach((d) => {
        term.writeln(`\r\x1b[1;36m[EVIDENCE DISCOVERED]\x1b[0m \x1b[36m${d.title}\x1b[0m`);
      });
    }

    if (result?.newlyCompletedObjectives?.length > 0) {
      result.newlyCompletedObjectives.forEach((obj) => {
        term.writeln(`\r\x1b[1;32m[OBJECTIVE COMPLETE]\x1b[0m \x1b[32m${obj.title}\x1b[0m`);
      });
    }

    if (result?.allComplete && result?.newlyCompletedObjectives?.length > 0) {
      term.writeln('\r\x1b[1;35m[CASE CLOSED]\x1b[0m \x1b[35mAll 3 primary objectives verified. Check the completion summary above.\x1b[0m');
    }

    term.write(getPrompt(currentPathRef.current));
  }, []);

  const runQuickCommand = useCallback(
    (cmd) => {
      const term = xtermRef.current;
      if (!term || !cmd) return;
      inputBufferRef.current = '';
      cursorPosRef.current = 0;
      historyIdxRef.current = -1;
      term.write('\r\x1b[2K');
      term.write(getPromptInline(currentPathRef.current));
      term.write(cmd);
      term.writeln('');
      submitCommand(cmd, term);
      term.focus();
    },
    [submitCommand]
  );

  const navigateHistory = useCallback((direction, term) => {
    const hist = localHistoryRef.current;
    if (hist.length === 0) return;

    if (direction === -1) {
      if (historyIdxRef.current === -1) {
        savedInputRef.current = inputBufferRef.current;
      }
      const next = historyIdxRef.current === -1 ? 0 : historyIdxRef.current + 1;
      if (next >= hist.length) return;
      historyIdxRef.current = next;
    } else {
      if (historyIdxRef.current === -1) return;
      historyIdxRef.current -= 1;
    }

    const cmd =
      historyIdxRef.current === -1
        ? savedInputRef.current
        : hist[hist.length - 1 - historyIdxRef.current];

    cursorPosRef.current = 0;
    inputBufferRef.current = cmd;
    term.write('\r\x1b[2K');
    term.write(getPromptInline(currentPathRef.current));
    term.write(cmd);
  }, []);

  const handleTabComplete = useCallback((term) => {
    const input = inputBufferRef.current;
    const hasSpace = input.includes(' ');

    if (!hasSpace) {
      const partial = input.toLowerCase();
      if (!partial) return;
      const matches = SUPPORTED_COMMANDS.filter((c) => c.startsWith(partial));
      if (matches.length === 0) return;
      if (matches.length === 1) {
        const addition = matches[0].slice(partial.length) + ' ';
        term.write(addition);
        inputBufferRef.current = matches[0] + ' ';
        cursorPosRef.current = 0;
      } else {
        term.write('\r\n\r' + matches.join('  ') + '\r\n');
        term.write(getPromptInline(currentPathRef.current) + input);
      }
      return;
    }

    const lastSpaceIdx = input.lastIndexOf(' ');
    const partial = input.slice(lastSpaceIdx + 1);
    const cmdPrefix = input.slice(0, lastSpaceIdx + 1);
    const cmdWord = cmdPrefix.trim().split(/\s+/)[0].toLowerCase();
    const dirsOnly = cmdWord === 'cd';

    let baseDir;
    let baseName;
    if (partial.includes('/')) {
      const slashIdx = partial.lastIndexOf('/');
      const dirPart = partial.slice(0, slashIdx) || '/';
      baseName = partial.slice(slashIdx + 1);
      baseDir = resolvePath(dirPart, currentPathRef.current);
    } else {
      baseDir = currentPathRef.current || '/';
      baseName = partial;
    }

    const files = virtualFilesRef.current || [];
    const matches = files
      .filter((f) => getParentPath(f.path) === normalizePath(baseDir))
      .filter((f) => !dirsOnly || f.type === 'directory')
      .filter((f) => f.name.startsWith(baseName))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((f) => (f.type === 'directory' ? `${f.name}/` : f.name));

    if (matches.length === 0) return;
    if (matches.length === 1) {
      const addition = matches[0].slice(baseName.length);
      term.write(addition);
      inputBufferRef.current = cmdPrefix + partial + addition;
      cursorPosRef.current = 0;
    } else {
      term.write('\r\n\r' + matches.join('  ') + '\r\n');
      term.write(getPromptInline(currentPathRef.current) + input);
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Reset local terminal refs on mount / investigation restart
    inputBufferRef.current = '';
    cursorPosRef.current = 0;
    currentPathRef.current = '/';
    localHistoryRef.current = [];
    historyIdxRef.current = -1;
    savedInputRef.current = '';

    const term = new Terminal({
      cursorBlink: true,
      cursorStyle: 'block',
      fontSize: 13.5,
      lineHeight: 1.35,
      fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      theme: {
        background: '#09090f',
        foreground: '#e2e8f0',
        cursor: '#a855f7',
        cursorAccent: '#09090f',
        selectionBackground: 'rgba(168, 85, 247, 0.32)',
        black: '#181825',
        red: '#f43f5e',
        green: '#10b981',
        yellow: '#f59e0b',
        blue: '#60a5fa',
        magenta: '#a855f7',
        cyan: '#22d3ee',
        white: '#e2e8f0',
        brightBlack: '#64748b',
        brightRed: '#fb7185',
        brightGreen: '#34d399',
        brightYellow: '#fbbf24',
        brightBlue: '#93c5fd',
        brightMagenta: '#c084fc',
        brightCyan: '#67e8f9',
        brightWhite: '#f8fafc',
      },
      scrollback: 1000,
      convertEol: true,
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(container);

    const safeFit = () => {
      try {
        fitAddon.fit();
      } catch {
        // Ignore fit errors during unmount/layout transitions
      }
    };

    safeFit();
    if (document.fonts?.ready) {
      document.fonts.ready.then(safeFit).catch(() => {});
    }

    xtermRef.current = term;
    fitAddonRef.current = fitAddon;

    printWelcomeBanner(term);
    term.write(getPrompt('/'));
    setIsReady(true);

    const keyDisposable = term.onKey(({ key, domEvent }) => {
      const code = domEvent.keyCode;

      if (code === 13) {
        const cmd = inputBufferRef.current;
        inputBufferRef.current = '';
        cursorPosRef.current = 0;
        historyIdxRef.current = -1;
        term.writeln('');
        submitCommand(cmd, term);
        return;
      }

      if (code === 8) {
        const buf = inputBufferRef.current;
        const pos = cursorPosRef.current;
        if (buf.length === 0) return;
        if (pos === 0) {
          inputBufferRef.current = buf.slice(0, -1);
          term.write('\b \b');
        } else if (pos < buf.length) {
          const deleteIdx = buf.length - pos - 1;
          inputBufferRef.current = buf.slice(0, deleteIdx) + buf.slice(deleteIdx + 1);
          redrawLine(term);
        }
        return;
      }

      if (domEvent.ctrlKey && domEvent.key.toLowerCase() === 'c') {
        inputBufferRef.current = '';
        cursorPosRef.current = 0;
        historyIdxRef.current = -1;
        term.write('^C');
        term.write(getPrompt(currentPathRef.current));
        return;
      }

      if (domEvent.ctrlKey && domEvent.key.toLowerCase() === 'l') {
        domEvent.preventDefault();
        term.clear();
        redrawLine(term);
        return;
      }

      if (code === 9) {
        domEvent.preventDefault();
        cursorPosRef.current = 0;
        handleTabComplete(term);
        return;
      }

      if (code === 38) {
        navigateHistory(-1, term);
        return;
      }

      if (code === 40) {
        navigateHistory(1, term);
        return;
      }

      if (code === 37) {
        if (cursorPosRef.current < inputBufferRef.current.length) {
          cursorPosRef.current++;
          term.write('\x1b[D');
        }
        return;
      }

      if (code === 39) {
        if (cursorPosRef.current > 0) {
          cursorPosRef.current--;
          term.write('\x1b[C');
        }
        return;
      }

      if (code === 36) {
        const buf = inputBufferRef.current;
        if (cursorPosRef.current < buf.length) {
          const moves = buf.length - cursorPosRef.current;
          cursorPosRef.current = buf.length;
          term.write(`\x1b[${moves}D`);
        }
        return;
      }

      if (code === 35) {
        if (cursorPosRef.current > 0) {
          term.write(`\x1b[${cursorPosRef.current}C`);
          cursorPosRef.current = 0;
        }
        return;
      }

      if (code === 46) {
        const buf = inputBufferRef.current;
        const pos = cursorPosRef.current;
        if (pos > 0) {
          const deleteIdx = buf.length - pos;
          inputBufferRef.current = buf.slice(0, deleteIdx) + buf.slice(deleteIdx + 1);
          cursorPosRef.current--;
          redrawLine(term);
        }
        return;
      }

      if (domEvent.ctrlKey || domEvent.altKey || domEvent.metaKey) return;
      if (key.length !== 1) return;

      historyIdxRef.current = -1;
      const buf = inputBufferRef.current;
      const pos = cursorPosRef.current;

      if (pos === 0) {
        inputBufferRef.current = buf + key;
        term.write(key);
      } else {
        const insertIdx = buf.length - pos;
        inputBufferRef.current = buf.slice(0, insertIdx) + key + buf.slice(insertIdx);
        redrawLine(term);
      }
    });

    const handleNativePaste = (event) => {
      const text =
        event.clipboardData?.getData('text/plain') ??
        event.clipboardData?.getData('text') ??
        '';
      event.preventDefault();
      event.stopPropagation();
      if (!text) return;

      const segments = text.split(/\r\n|\r|\n/);
      if (segments.length === 1) {
        const buf = inputBufferRef.current;
        const pos = cursorPosRef.current;
        const insertIdx = buf.length - pos;
        inputBufferRef.current = buf.slice(0, insertIdx) + segments[0] + buf.slice(insertIdx);
        if (pos === 0) term.write(segments[0]);
        else redrawLine(term);
        return;
      }

      const buf = inputBufferRef.current;
      const pos = cursorPosRef.current;
      const insertIdx = buf.length - pos;
      const before = buf.slice(0, insertIdx);
      const after = buf.slice(insertIdx);

      inputBufferRef.current = '';
      cursorPosRef.current = 0;
      historyIdxRef.current = -1;
      if (after.length > 0) term.write('\x1b[K');

      segments.forEach((seg, idx) => {
        const full = (idx === 0 ? before : '') + seg + (idx === segments.length - 1 ? after : '');
        const echo = seg + (idx === segments.length - 1 ? after : '');
        if (!full.trim()) {
          term.write(getPrompt(currentPathRef.current));
          return;
        }
        term.write(echo);
        term.writeln('');
        submitCommand(full, term);
      });
    };

    container.addEventListener('paste', handleNativePaste, true);
    window.addEventListener('resize', safeFit);

    let resizeObserver;
    let fitRafId = 0;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (fitRafId) window.cancelAnimationFrame(fitRafId);
        fitRafId = window.requestAnimationFrame(() => {
          fitRafId = 0;
          safeFit();
        });
      });
      resizeObserver.observe(container);
    }

    return () => {
      if (fitRafId) window.cancelAnimationFrame(fitRafId);
      keyDisposable.dispose();
      container.removeEventListener('paste', handleNativePaste, true);
      window.removeEventListener('resize', safeFit);
      resizeObserver?.disconnect();
      term.dispose();
      xtermRef.current = null;
      fitAddonRef.current = null;
    };
  }, [resetCount, submitCommand, redrawLine, navigateHistory, handleTabComplete]);

  return {
    containerRef,
    isReady,
    runQuickCommand,
  };
}
