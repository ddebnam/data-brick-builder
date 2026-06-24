import mascot from '../assets/brick-mascot.svg';

export default function WelcomeScreen({ onStart }) {
  return (
    <section className="welcome-screen screen-card">
      <div className="welcome-copy">
        <p className="eyebrow">Data Brick Builder</p>
        <h1>Build the question before you write the query.</h1>
        <p className="lead">
          Practice the part of SQL that happens before typing SELECT: finding the
          source table, related tables, useful columns, and the relationships
          that hold the data together.
        </p>

        <div className="learning-path" aria-label="Learning path">
          <span>Business Question</span>
          <span>Source Table</span>
          <span>Relationships</span>
          <span>Columns</span>
          <span>SQL</span>
        </div>

        <button className="primary-button big-button" type="button" onClick={onStart}>
          Start Building
        </button>
      </div>

      <div className="welcome-art">
        <img src={mascot} alt="A cheerful stack of connected data bricks" />
      </div>
    </section>
  );
}
