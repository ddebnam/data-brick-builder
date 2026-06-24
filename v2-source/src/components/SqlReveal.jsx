export default function SqlReveal({ finalSql, onBackToMap, onSummary, sqlExplanation }) {
  return (
    <section className="sql-reveal screen-card">
      <header className="reveal-header">
        <div>
          <p className="eyebrow">SQL Reveal</p>
          <h1>Your data bricks became a query.</h1>
          <p className="lead">
            The source table, relationships, columns, and filters now line up as
            SQL clauses.
          </p>
        </div>
        <div className="sql-badge">SELECT</div>
      </header>

      <div className="sql-layout">
        <pre className="sql-block">
          <code>{finalSql}</code>
        </pre>

        <section className="sql-explainer">
          <h2>Plain-English walkthrough</h2>
          {sqlExplanation.map((item) => (
            <article key={item.clause}>
              <strong>{item.clause}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </section>
      </div>

      <div className="screen-actions">
        <button className="secondary-button" type="button" onClick={onBackToMap}>
          Back to Map
        </button>
        <button className="primary-button" type="button" onClick={onSummary}>
          View Progress Summary
        </button>
      </div>
    </section>
  );
}
