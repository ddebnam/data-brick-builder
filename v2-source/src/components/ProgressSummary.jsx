export default function ProgressSummary({
  completedLevelIds,
  lessons,
  onBackToMap,
  onReset,
  practicedTopics,
}) {
  const completedCount = completedLevelIds.length;

  return (
    <section className="progress-summary screen-card">
      <header>
        <p className="eyebrow">Progress Summary</p>
        <h1>{completedCount === lessons.length ? 'Build complete.' : 'Build in progress.'}</h1>
        <p className="lead">
          You practiced the discovery steps that turn a business request into a
          trustworthy SQL plan.
        </p>
      </header>

      <div className="summary-grid">
        <section className="summary-panel">
          <h2>Practiced</h2>
          <ul className="practice-list">
            {practicedTopics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </section>

        <section className="summary-panel">
          <h2>Level Status</h2>
          <div className="summary-levels">
            {lessons.map((lesson) => (
              <div key={lesson.id}>
                <span>{lesson.number}</span>
                <strong>{lesson.title}</strong>
                <em>
                  {completedLevelIds.includes(lesson.id) ? 'Complete' : 'Ready'}
                </em>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="screen-actions">
        <button className="secondary-button" type="button" onClick={onBackToMap}>
          Back to Map
        </button>
        <button className="text-button" type="button" onClick={onReset}>
          Reset progress
        </button>
      </div>
    </section>
  );
}
