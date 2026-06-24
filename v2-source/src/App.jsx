import { useCallback, useEffect, useMemo, useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import LessonMap from './components/LessonMap.jsx';
import LevelScreen from './components/LevelScreen.jsx';
import SqlReveal from './components/SqlReveal.jsx';
import ProgressSummary from './components/ProgressSummary.jsx';
import {
  columns,
  finalSql,
  lessons,
  practicedTopics,
  queryParts,
  relationships,
  sqlExplanation,
  STORAGE_KEY,
  tables,
} from './data/lessons.js';

const defaultProgress = {
  hasStarted: false,
  completedLevelIds: [],
  lastLevelId: lessons[0].id,
};

function normalizeProgress(savedProgress) {
  const completedLevelIds = Array.isArray(savedProgress?.completedLevelIds)
    ? savedProgress.completedLevelIds.filter((levelId) =>
        lessons.some((lesson) => lesson.id === levelId),
      )
    : [];
  const lastLevelId = lessons.some((lesson) => lesson.id === savedProgress?.lastLevelId)
    ? savedProgress.lastLevelId
    : lessons[0].id;

  return {
    hasStarted: Boolean(savedProgress?.hasStarted),
    completedLevelIds,
    lastLevelId,
  };
}

function loadProgress() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeProgress(JSON.parse(saved)) : defaultProgress;
  } catch {
    return defaultProgress;
  }
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [view, setView] = useState(progress.hasStarted ? 'map' : 'welcome');
  const [activeLevelId, setActiveLevelId] = useState(progress.lastLevelId);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The game still works without saved progress when storage is unavailable.
    }
  }, [progress]);

  const activeLevel = useMemo(
    () => lessons.find((lesson) => lesson.id === activeLevelId) ?? lessons[0],
    [activeLevelId],
  );

  const completeLevel = useCallback((levelId) => {
    setProgress((current) => {
      const completed = current.completedLevelIds.includes(levelId)
        ? current.completedLevelIds
        : [...current.completedLevelIds, levelId];

      return {
        ...current,
        hasStarted: true,
        completedLevelIds: completed,
        lastLevelId: levelId,
      };
    });
  }, []);

  const startGame = () => {
    setProgress((current) => ({ ...current, hasStarted: true }));
    setView('map');
  };

  const resetProgress = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors so reset can still restore the in-memory game state.
    }
    setProgress(defaultProgress);
    setActiveLevelId(lessons[0].id);
    setView('welcome');
  };

  const openLevel = (levelId) => {
    setActiveLevelId(levelId);
    setProgress((current) => ({ ...current, lastLevelId: levelId }));
    setView('level');
  };

  const goToNextLevel = () => {
    const currentIndex = lessons.findIndex((lesson) => lesson.id === activeLevel.id);
    const nextLesson = lessons[currentIndex + 1];

    if (nextLesson) {
      openLevel(nextLesson.id);
      return;
    }

    setView('summary');
  };

  const showSql = () => {
    completeLevel('sql-reveal');
    setView('sql');
  };

  return (
    <main className="app-shell">
      {view === 'welcome' && <WelcomeScreen onStart={startGame} />}

      {view === 'map' && (
        <LessonMap
          completedLevelIds={progress.completedLevelIds}
          lessons={lessons}
          onOpenLevel={openLevel}
          onReset={resetProgress}
          onSummary={() => setView('summary')}
        />
      )}

      {view === 'level' && (
        <LevelScreen
          columns={columns}
          completedLevelIds={progress.completedLevelIds}
          lesson={activeLevel}
          onBackToMap={() => setView('map')}
          onComplete={completeLevel}
          onNextLevel={goToNextLevel}
          onShowSql={showSql}
          queryParts={queryParts}
          relationships={relationships}
          tables={tables}
        />
      )}

      {view === 'sql' && (
        <SqlReveal
          finalSql={finalSql}
          onBackToMap={() => setView('map')}
          onSummary={() => setView('summary')}
          sqlExplanation={sqlExplanation}
        />
      )}

      {view === 'summary' && (
        <ProgressSummary
          completedLevelIds={progress.completedLevelIds}
          lessons={lessons}
          onBackToMap={() => setView('map')}
          onReset={resetProgress}
          practicedTopics={practicedTopics}
        />
      )}
    </main>
  );
}
