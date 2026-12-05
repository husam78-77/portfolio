import React from 'react';
import { FileSearch, Sparkles } from 'lucide-react';
import styles from './EvidencePanel.module.css';

export default function EvidencePanel({ unlockedDiscoveries, totalDiscoveries }) {
  return (
    <section className={styles.card} aria-label="Evidence Discovered">
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <FileSearch size={15} className={styles.icon} />
          <h2 className={styles.title}>Evidence Discovery</h2>
        </div>
        <span className={styles.counter}>
          {unlockedDiscoveries.length}/{totalDiscoveries}
        </span>
      </div>

      {unlockedDiscoveries.length === 0 ? (
        <div className={styles.empty}>
          No forensic artifacts logged yet. Run commands like <code>cat /var/log/auth.log</code> or{' '}
          <code>last</code> to uncover evidence.
        </div>
      ) : (
        <ul className={styles.list}>
          {unlockedDiscoveries.map((item) => (
            <li key={item.key} className={styles.item}>
              <div className={styles.itemTop}>
                <span className={styles.itemTitle}>
                  <Sparkles size={12} className={styles.spark} />
                  {item.title}
                </span>
                <span className={styles.points}>+{item.points} pts</span>
              </div>
              <p className={styles.summary}>{item.summary}</p>
              <div className={styles.meta}>
                <span className={styles.category}>{item.category}</span>
                <span className={styles.artifact}>{item.artifact}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
