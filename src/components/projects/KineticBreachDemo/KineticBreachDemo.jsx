import React from 'react';
import '@xterm/xterm/css/xterm.css';
import './styles/tokens.css';
import './styles/layout.css';
import './portfolioTheme.css';

import { useInvestigationSession } from './hooks/useInvestigationSession';
import { useDemoTerminal } from './hooks/useDemoTerminal';

import DemoHeader from './components/DemoHeader/DemoHeader';
import DemoTerminal from './components/Terminal/DemoTerminal';
import ObjectiveTracker from './components/ObjectiveTracker/ObjectiveTracker';
import EvidencePanel from './components/EvidencePanel/EvidencePanel';
import AriaAssistant from './components/AriaAssistant/AriaAssistant';
import CompletionBanner from './components/CompletionBanner/CompletionBanner';

/**
 * KineticBreachDemo
 * Self-contained interactive portfolio showcase component.
 *
 * Drop into any React application:
 *   <KineticBreachDemo embedded />
 */
export default function KineticBreachDemo({ embedded = false, className = '' }) {
  const session = useInvestigationSession();

  const terminal = useDemoTerminal({
    virtualFiles: session.virtualFiles,
    resetCount: session.resetCount,
    onExecuteCommand: session.executeCommand,
  });

  const hasBonus = session.unlockedKeys.includes('POST_LOGIN_ACTIVITY_CONFIRMED');

  return (
    <div
      className={`kb-demo kb-demo-shell ${embedded ? 'kb-demo-shell--embedded' : ''} ${className}`.trim()}
    >
      <DemoHeader
        scenario={session.scenario}
        completionPercent={session.completionPercent}
        completedCount={session.completedObjectiveIds.length}
        totalObjectives={session.objectives.length}
        scoreSummary={session.scoreSummary}
        commandCount={session.commandHistory.length}
        onRestart={session.restartInvestigation}
      />

      <div className="kb-demo-main">
        <div className="kb-demo-left">
          <div className="kb-demo-brief">
            <span className="kb-demo-brief__label">Incident Brief</span>
            <p className="kb-demo-brief__text">{session.scenario.brief}</p>
            <p className="kb-demo-brief__hint">
              Start by typing <code>help</code> or <code>ls /var/log</code> in the terminal below.
            </p>
          </div>

          {session.allObjectivesComplete && (
            <CompletionBanner
              scoreSummary={session.scoreSummary}
              commandCount={session.commandHistory.length}
              hintsUsed={session.hintsUsed}
              hasBonus={hasBonus}
              onRestart={session.restartInvestigation}
            />
          )}

          <DemoTerminal
            containerRef={terminal.containerRef}
            currentPath={session.currentPath}
            isReady={terminal.isReady}
            recentDiscoveryFlash={session.recentDiscoveryFlash}
            onRunQuickCommand={terminal.runQuickCommand}
          />
        </div>

        <aside className="kb-demo-right">
          <ObjectiveTracker
            objectives={session.objectives}
            completedObjectiveIds={session.completedObjectiveIds}
          />

          <EvidencePanel
            unlockedDiscoveries={session.unlockedDiscoveries}
            totalDiscoveries={session.discoveries.length}
          />

          <AriaAssistant
            messages={session.ariaMessages}
            currentObjectiveHintLevel={session.currentObjectiveHintLevel}
            allObjectivesComplete={session.allObjectivesComplete}
            hintsUsed={session.hintsUsed}
            onRequestHint={session.requestHint}
          />
        </aside>
      </div>
    </div>
  );
}
