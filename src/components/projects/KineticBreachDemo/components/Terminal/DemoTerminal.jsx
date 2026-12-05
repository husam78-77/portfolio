import React from 'react';
import { Terminal as TerminalIcon, Zap } from 'lucide-react';
import styles from './DemoTerminal.module.css';

const QUICK_COMMANDS = [
  'help',
  'ls /var/log',
  'cat /var/log/auth.log',
  'last',
  'ls -la /home/admin',
];

export default function DemoTerminal({
  containerRef,
  currentPath,
  isReady,
  recentDiscoveryFlash,
  onRunQuickCommand,
}) {
  return (
    <section
      className={`${styles.wrapper} ${recentDiscoveryFlash ? styles.discoveryFlash : ''}`}
      aria-label="Interactive Forensic Terminal"
    >
      <div className={styles.chrome}>
        <div className={styles.chromeLeft}>
          <div className={styles.trafficLights} aria-hidden="true">
            <span className={`${styles.dot} ${styles.dotRed}`} />
            <span className={`${styles.dot} ${styles.dotAmber}`} />
            <span className={`${styles.dot} ${styles.dotGreen}`} />
          </div>
          <span className={styles.shellLabel}>SERVER01 // FORENSIC SHELL</span>
        </div>

        <div className={styles.pathReadout}>
          <TerminalIcon size={13} className={styles.pathIcon} />
          <span className={styles.pathUser}>investigator@server01</span>
          <span className={styles.pathSep}>:</span>
          <span className={styles.pathValue}>{currentPath === '/' ? '~' : currentPath}</span>
        </div>

        <div className={styles.status}>
          <span className={`${styles.statusDot} ${isReady ? styles.statusReady : ''}`} />
          <span>{isReady ? 'LIVE' : 'INIT'}</span>
        </div>
      </div>

      <div className={styles.xtermHost} ref={containerRef} />

      <div className={styles.quickBar}>
        <span className={styles.quickLabel}>
          <Zap size={12} /> Quick try:
        </span>
        <div className={styles.quickChips}>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className={styles.chip}
              onClick={() => onRunQuickCommand(cmd)}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
