import React from 'react';
import { Shield, RotateCcw, Award, Terminal as TerminalIcon } from 'lucide-react';
import styles from './DemoHeader.module.css';

export default function DemoHeader({
  scenario,
  completionPercent,
  completedCount,
  totalObjectives,
  scoreSummary,
  commandCount,
  onRestart,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.brandGroup}>
        <div className={styles.logoMark} aria-hidden="true">
          <Shield size={18} strokeWidth={2.2} />
        </div>
        <div className={styles.titles}>
          <div className={styles.brandRow}>
            <span className={styles.brand}>KINETIC BREACH</span>
            <span className={styles.badge}>INTERACTIVE DEMO</span>
          </div>
          <div className={styles.scenarioRow}>
            <span className={styles.code}>{scenario.code}</span>
            <span className={styles.dot}>·</span>
            <span className={styles.scenarioTitle}>{scenario.title}</span>
            <span className={styles.dot}>·</span>
            <span className={styles.host}>
              <TerminalIcon size={12} /> {scenario.host}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.metricsGroup}>
        <div className={styles.progressBlock}>
          <div className={styles.progressLabels}>
            <span>PROGRESS</span>
            <span className={styles.progressValue}>
              {completedCount}/{totalObjectives} ({completionPercent}%)
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>

        <div className={styles.statPill} title="Investigation Score">
          <Award size={14} className={styles.statIcon} />
          <span className={styles.statLabel}>SCORE</span>
          <span className={styles.statValue}>
            {scoreSummary.score}
            <span className={styles.statMax}>/{scoreSummary.maxPoints}</span>
          </span>
          <span className={styles.gradeTag}>{scoreSummary.grade}</span>
        </div>

        <div className={styles.cmdCount} title="Commands executed this session">
          <span>CMDS</span>
          <strong>{commandCount}</strong>
        </div>

        <button
          type="button"
          className={styles.restartBtn}
          onClick={onRestart}
          title="Reset terminal, objectives, evidence, and ARIA hints"
        >
          <RotateCcw size={14} />
          <span>Restart</span>
        </button>
      </div>
    </header>
  );
}
