import { Link } from 'react-router-dom';

function AssignmentCard({ assignment }) {
  const isComingSoon = assignment.status === 'Coming Soon';

  return (
    <article className={`assignment-card ${isComingSoon ? 'assignment-card--muted' : ''}`}>
      <div className="assignment-card__topline">
        <span className="assignment-card__icon" aria-hidden="true">
          {assignment.icon}
        </span>
        <span className={`status-pill ${isComingSoon ? 'status-pill--muted' : ''}`}>
          {assignment.status}
        </span>
      </div>

      <div>
        <h3>{assignment.title}</h3>
        <p className="assignment-card__subtitle">{assignment.subtitle}</p>
        <p>{assignment.description}</p>
      </div>

      <Link className="button button--primary" to={assignment.path}>
        Open
      </Link>
    </article>
  );
}

export default AssignmentCard;
