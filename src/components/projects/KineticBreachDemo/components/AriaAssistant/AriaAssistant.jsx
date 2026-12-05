import React, { useEffect, useRef } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import styles from './AriaAssistant.module.css';

export default function AriaAssistant({
  messages,
  currentObjectiveHintLevel,
  allObjectivesComplete,
  hintsUsed,
  onRequestHint,
}) {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <section className={styles.card} aria-label="ARIA Assistant">
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.avatar} aria-hidden="true">
            <Bot size={15} />
          </div>
          <div>
            <h2 className={styles.title}>ARIA</h2>
            <span className={styles.subtitle}>Adaptive Response Intelligence Assistant</span>
          </div>
        </div>

        <div className={styles.levelPips} title="Current objective hint depth (1–3)">
          {[1, 2, 3].map((lvl) => (
            <span
              key={lvl}
              className={`${styles.pip} ${currentObjectiveHintLevel >= lvl ? styles.pipActive : ''}`}
            />
          ))}
        </div>
      </div>

      <div className={styles.log} ref={logRef}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.message} ${msg.isComplete ? styles.messageComplete : ''}`}
          >
            <div className={styles.msgMeta}>
              <span className={styles.msgBadge}>{msg.levelLabel}</span>
              {msg.objectiveTitle && (
                <span className={styles.msgTarget}>{msg.objectiveTitle}</span>
              )}
            </div>
            <p className={styles.msgText}>{msg.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <span className={styles.hintCount}>
          {hintsUsed === 0 ? 'No hints used' : `${hintsUsed} hint${hintsUsed === 1 ? '' : 's'} used (-${hintsUsed * 3} pts)`}
        </span>
        <button
          type="button"
          className={styles.hintBtn}
          onClick={onRequestHint}
        >
          <Sparkles size={13} />
          <span>{allObjectivesComplete ? 'Case Summary' : 'Request Hint'}</span>
        </button>
      </div>
    </section>
  );
}
