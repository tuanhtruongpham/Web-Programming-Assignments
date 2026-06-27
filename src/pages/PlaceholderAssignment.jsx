import { Link } from 'react-router-dom';

function PlaceholderAssignment({ assignmentNumber, title }) {
  return (
    <section className="page-section placeholder-page">
      <div className="placeholder-card">
        <span className="placeholder-card__badge">Assignment {assignmentNumber}</span>
        <h2>{title}</h2>
        <p>
          Coming Soon. This section is already connected to the dashboard navigation,
          so a new API project can be added here without redesigning the application shell.
        </p>
        <Link className="button button--primary" to="/">
          Back to Dashboard
        </Link>
      </div>
    </section>
  );
}

export default PlaceholderAssignment;
