export default function FeedbackPanel({
  feedback,
  hint,
  onExplain,
  onHint,
  showExplanation,
  whyThisMatters,
}) {
  return (
    <aside className={`feedback-panel tone-${feedback.tone}`}>
      <p className="eyebrow">Coach Notes</p>
      <h2>{feedback.title}</h2>
      <p>{feedback.message}</p>

      {hint && (
        <div className="hint-box">
          <strong>Hint</strong>
          <span>{hint}</span>
        </div>
      )}

      {showExplanation && (
        <div className="why-box">
          <strong>Why this matters</strong>
          <span>{whyThisMatters}</span>
        </div>
      )}

      <div className="feedback-actions">
        <button className="secondary-button" type="button" onClick={onHint}>
          Hint
        </button>
        <button className="secondary-button" type="button" onClick={onExplain}>
          Explain This
        </button>
      </div>
    </aside>
  );
}
