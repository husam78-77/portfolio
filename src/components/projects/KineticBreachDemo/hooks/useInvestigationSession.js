/**
 * useInvestigationSession.js
 * Central state orchestrator for the standalone KINETIC BREACH demo.
 * Connects the pure engine modules (parser, VFS, discovery, objectives,
 * scoring, ARIA) to React state with zero network/backend dependencies.
 */

import { useState, useCallback, useRef } from 'react';
import {
  SCENARIO_META,
  VIRTUAL_FILES,
  LAST_LOGIN_RECORDS,
  DISCOVERIES,
  OBJECTIVES,
} from '../data/scenario';
import { ARIA_INTRO } from '../data/hints';
import { parseCommand, buildErrorOutput } from '../engine/commandParser';
import { executeVfsCommand } from '../engine/virtualFilesystem';
import {
  matchDiscoveries,
  resolveCompletedObjectives,
  calculateCompletionPercent,
} from '../engine/investigationEngine';
import { calculateScore } from '../engine/scoringEngine';
import { resolveAriaHint } from '../engine/ariaEngine';

function createInitialAriaMessages() {
  return [
    {
      id: 'aria-intro',
      levelLabel: 'SYSTEM ONLINE',
      objectiveTitle: SCENARIO_META.title,
      text: ARIA_INTRO,
      isIntro: true,
    },
  ];
}

export function useInvestigationSession() {
  const [currentPath, setCurrentPath] = useState('/');
  const [commandHistory, setCommandHistory] = useState([]);
  const [unlockedKeys, setUnlockedKeys] = useState([]);
  const [completedObjectiveIds, setCompletedObjectiveIds] = useState([]);
  const [ariaMessages, setAriaMessages] = useState(createInitialAriaMessages);
  const [hintLevelsByObjective, setHintLevelsByObjective] = useState({});
  const [hintsUsed, setHintsUsed] = useState(0);
  const [recentDiscoveryFlash, setRecentDiscoveryFlash] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  // Refs ensure terminal callbacks always read the latest synchronous state
  // even when multi-line pastes execute commands back-to-back.
  const stateRef = useRef({
    currentPath: '/',
    commandHistory: [],
    unlockedKeys: [],
    completedObjectiveIds: [],
    hintLevelsByObjective: {},
    hintsUsed: 0,
  });

  stateRef.current = {
    currentPath,
    commandHistory,
    unlockedKeys,
    completedObjectiveIds,
    hintLevelsByObjective,
    hintsUsed,
  };

  const executeCommand = useCallback((rawCommand) => {
    const snapshot = stateRef.current;
    const parsed = parseCommand(rawCommand);

    if (!parsed.valid) {
      const nextHistory = [
        ...snapshot.commandHistory,
        { command: rawCommand, matched: false, timestamp: Date.now() },
      ];
      stateRef.current.commandHistory = nextHistory;
      setCommandHistory(nextHistory);

      return {
        output: buildErrorOutput(parsed),
        nextPath: snapshot.currentPath,
        clear: false,
        newDiscoveries: [],
        newlyCompletedObjectives: [],
      };
    }

    const vfsResult = executeVfsCommand({
      parsed,
      virtualFiles: VIRTUAL_FILES,
      currentPath: snapshot.currentPath,
      commandHistory: snapshot.commandHistory,
      lastRecords: LAST_LOGIN_RECORDS,
    });

    const newDiscoveries = matchDiscoveries(
      parsed,
      DISCOVERIES,
      snapshot.unlockedKeys,
      snapshot.currentPath
    );

    const nextUnlockedKeys =
      newDiscoveries.length > 0
        ? [...snapshot.unlockedKeys, ...newDiscoveries.map((d) => d.key)]
        : snapshot.unlockedKeys;

    const nextCompletedIds = resolveCompletedObjectives(OBJECTIVES, nextUnlockedKeys);
    const newlyCompletedObjectives = OBJECTIVES.filter(
      (obj) =>
        nextCompletedIds.includes(obj.id) &&
        !snapshot.completedObjectiveIds.includes(obj.id)
    );

    const nextHistory = [
      ...snapshot.commandHistory,
      {
        command: rawCommand,
        matched: newDiscoveries.length > 0,
        timestamp: Date.now(),
      },
    ];

    // Update refs synchronously for sequential multi-line paste commands
    stateRef.current = {
      ...snapshot,
      currentPath: vfsResult.nextPath,
      commandHistory: nextHistory,
      unlockedKeys: nextUnlockedKeys,
      completedObjectiveIds: nextCompletedIds,
    };

    setCurrentPath(vfsResult.nextPath);
    setCommandHistory(nextHistory);
    if (newDiscoveries.length > 0) {
      setUnlockedKeys(nextUnlockedKeys);
      setRecentDiscoveryFlash(true);
      setTimeout(() => setRecentDiscoveryFlash(false), 1200);
    }
    if (newlyCompletedObjectives.length > 0) {
      setCompletedObjectiveIds(nextCompletedIds);
    }

    return {
      output: vfsResult.output,
      nextPath: vfsResult.nextPath,
      clear: Boolean(vfsResult.clear),
      newDiscoveries,
      newlyCompletedObjectives,
      allComplete: nextCompletedIds.length === OBJECTIVES.length,
    };
  }, []);

  const requestHint = useCallback(() => {
    const snapshot = stateRef.current;
    const result = resolveAriaHint({
      objectives: OBJECTIVES,
      completedObjectiveIds: snapshot.completedObjectiveIds,
      unlockedDiscoveryKeys: snapshot.unlockedKeys,
      hintLevelsByObjective: snapshot.hintLevelsByObjective,
      commandHistory: snapshot.commandHistory,
    });

    const nextHintsUsed = result.isComplete ? snapshot.hintsUsed : snapshot.hintsUsed + 1;
    stateRef.current = {
      ...snapshot,
      hintLevelsByObjective: result.nextLevelsMap,
      hintsUsed: nextHintsUsed,
    };

    setHintLevelsByObjective(result.nextLevelsMap);
    if (!result.isComplete) {
      setHintsUsed(nextHintsUsed);
    }

    setAriaMessages((prev) => [
      ...prev,
      {
        id: `aria-${Date.now()}-${prev.length}`,
        level: result.level,
        levelLabel: result.levelLabel,
        objectiveTitle: result.objectiveTitle,
        text: result.text,
        isComplete: result.isComplete,
      },
    ]);
  }, []);

  const restartInvestigation = useCallback(() => {
    stateRef.current = {
      currentPath: '/',
      commandHistory: [],
      unlockedKeys: [],
      completedObjectiveIds: [],
      hintLevelsByObjective: {},
      hintsUsed: 0,
    };

    setCurrentPath('/');
    setCommandHistory([]);
    setUnlockedKeys([]);
    setCompletedObjectiveIds([]);
    setAriaMessages(createInitialAriaMessages());
    setHintLevelsByObjective({});
    setHintsUsed(0);
    setRecentDiscoveryFlash(false);
    setResetCount((c) => c + 1);
  }, []);

  const unlockedDiscoveries = DISCOVERIES.filter((d) => unlockedKeys.includes(d.key));
  const completionPercent = calculateCompletionPercent(OBJECTIVES, completedObjectiveIds);
  const allObjectivesComplete = completedObjectiveIds.length === OBJECTIVES.length;
  const scoreSummary = calculateScore({
    discoveries: DISCOVERIES,
    unlockedKeys,
    hintsUsed,
  });

  const nextObjective = OBJECTIVES.find((obj) => !completedObjectiveIds.includes(obj.id)) || null;
  const currentObjectiveHintLevel = nextObjective
    ? hintLevelsByObjective[nextObjective.id] || 0
    : 3;

  return {
    scenario: SCENARIO_META,
    virtualFiles: VIRTUAL_FILES,
    objectives: OBJECTIVES,
    discoveries: DISCOVERIES,
    currentPath,
    commandHistory,
    unlockedKeys,
    unlockedDiscoveries,
    completedObjectiveIds,
    completionPercent,
    allObjectivesComplete,
    scoreSummary,
    ariaMessages,
    hintsUsed,
    currentObjectiveHintLevel,
    recentDiscoveryFlash,
    resetCount,
    executeCommand,
    requestHint,
    restartInvestigation,
  };
}
