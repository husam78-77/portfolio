import React from 'react';
import { Target, CheckCircle2, Circle } from 'lucide-react';
import styles from './ObjectiveTracker.module.css';

export default function ObjectiveTracker({ objectives, completedObjectiveIds }) {
  const completedSet = new Set(completedObjectiveIds);

  return (
    <section className={styles.card} aria-label="Investigation Objectives">
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <Target size={15} className={styles.icon} />
          <h2 className={styles.title}>Investigation Objectives</h2>
        </div>
        <span className={styles.counter}>
          {completedObjectiveIds.length}/{objectives.length}
        </span>
      </div>

      <ul className={styles.list}>
        {objectives.map((obj, index) => {
          const isDone = completedSet.has(obj.id);
          return (
            <li
              key={obj.id}
              className={`${styles.item} ${isDone ? styles.itemDone : ''}`}
            >
              <div className={styles.statusIcon} aria-hidden="true">
                {isDone ? (
                  <CheckCircle2 size={17} className={styles.doneIcon} />
                ) : (
                  <Circle size={17} className={styles.pendingIcon} />
                )}
              </div>
              <div className={styles.body}>
                <div className={styles.itemHeader}>
                  <span className={styles.stepNum}>0{index + 1}</span>
                  <span className={styles.itemTitle}>{obj.title}</span>
                </div>
                <p className={styles.itemDesc}>
                  {isDone ? 'Verified with forensic evidence.' : obj.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
