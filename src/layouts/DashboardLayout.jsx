import { NavLink, Outlet } from 'react-router-dom';
import { navigationItems } from '../data/assignments.js';

const formattedDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
}).format(new Date());

function DashboardLayout() {
  return (
    <div className="dashboard-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="sidebar__brand">
          <span className="sidebar__brand-mark">SA</span>
          <div>
            <p>Student</p>
            <strong>Assignments</strong>
          </div>
        </div>

        <nav className="sidebar__nav">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
              }
            >
              <span className="sidebar__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="dashboard-shell__body">
        <header className="top-header">
          <div>
            <p className="eyebrow">University Project</p>
            <h1>Student Assignment Dashboard</h1>
          </div>

          <div className="top-header__meta" aria-label="Student information">
            <div>
              <span>Student</span>
              <strong>Phạm Trương Anh Tú</strong>
            </div>
            <div>
              <span>ID</span>
              <strong>051205000251</strong>
            </div>
            <div>
              <span>Date</span>
              <strong>{formattedDate}</strong>
            </div>
          </div>
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
