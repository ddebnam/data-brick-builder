export default function LessonMap({
  completedLevelIds,
  lessons,
  onOpenLevel,
  onReset,
  onSummary,
}) {
  const nextLesson = lessons.find((lesson) => !completedLevelIds.includes(lesson.id));
  const progressPercent = Math.round((completedLevelIds.length / lessons.length) * 100);

  return (
    <section className="lesson-map">
      <header className="map-header">
        <div>
          <p className="eyebrow">Lesson Map</p>
          <h1>Pick a build set.</h1>
          <p className="lead">
            Five playful build sets turn one call-center question into a finished
            SQL query.
          </p>
        </div>

        <div className="progress-card" aria-label="Progress">
          <span>{progressPercent}% complete</span>
          <div className="progress-track">
            <div style={{ width: `${progressPercent}%` }} />
          </div>
          <button className="text-button" type="button" onClick={onReset}>
            Reset progress
          </button>
        </div>
      </header>

      <div className="level-road">
        {lessons.map((lesson) => {
          const isComplete = completedLevelIds.includes(lesson.id);
          const isSuggested = nextLesson?.id === lesson.id;

          return (
            <article
              className={`level-card ${isComplete ? 'is-complete' : ''} ${
                isSuggested ? 'is-suggested' : ''
              }`}
              key={lesson.id}
            >
              <div className="level-number" aria-hidden="true">
                {lesson.number}
              </div>
              <div>
                <p className="level-status">
                  {isComplete ? 'Built' : isSuggested ? 'Suggested next' : 'Ready'}
                </p>
                <p className="set-card-name">{lesson.setName}</p>
                <h2>{lesson.title}</h2>
                <p>{lesson.setGoal ?? lesson.shortExplanation}</p>
              </div>
              <button
                className={isComplete ? 'secondary-button' : 'primary-button'}
                type="button"
                onClick={() => onOpenLevel(lesson.id)}
              >
                {isComplete ? 'Review Level' : 'Build Level'}
              </button>
            </article>
          );
        })}
      </div>

      <div className="map-actions">
        <button className="secondary-button" type="button" onClick={onSummary}>
          View Progress Summary
        </button>
      </div>
    </section>
  );
}
