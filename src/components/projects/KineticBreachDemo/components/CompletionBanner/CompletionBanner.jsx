import React from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import styles from './CompletionBanner.module.css';

export default function CompletionBanner({
  scoreSummary,
  commandCount,
  hintsUsed,
  hasBonus,
  onRestart,
}) {
  return (
    <div className={styles.banner} role="status" aria-live="polite">
      <div className={styles.left}>
        <CheckCircle2 size={20} className={styles.icon} />
        <div>
          <div className={styles.title}>Investigation Complete — Case Verified</div>
          <p className={styles.desc}>
            Confirmed SSH brute-force from <code>203.0.113.25</code> against <code>admin</code> on{' '}
            <code>server01</code>.
            {!hasBonus && ' Tip: inspect /home/admin/.bash_history for +10 bonus pts.'}
          </p>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.metrics}>
          <span>
            Score <strong>{scoreSummary.score}/{scoreSummary.maxPoints}</strong> ({scoreSummary.grade})
          </span>
          <span>
            Commands <strong>{commandCount}</strong>
          </span>
          <span>
            Hints <strong>{hintsUsed}</strong>
          </span>
        </div>
        <button type="button" className={styles.replayBtn} onClick={onRestart}>
          <RotateCcw size={13} />
          <span>Replay Demo</span>
        </button>
      </div>
    </div>
  );
}
