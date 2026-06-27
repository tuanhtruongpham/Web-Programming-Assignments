import AssignmentCard from '../components/AssignmentCard.jsx';
import { assignments } from '../data/assignments.js';

function Dashboard() {
  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Overview</p>
        <h2>Assignments</h2>
        <p>
          A single-page web application combining four assignments to demonstrate core JavaScript and API handling skills.
        </p>
      </div>

      <div className="assignment-grid">
        {assignments.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
