import { useEffect, useState } from 'react';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import UserCard from '../components/UserCard.jsx';
import { getRandomUsers } from '../services/randomUserService.js';

function Assignment2() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    setError('');

    try {
      const randomUsers = await getRandomUsers(10);
      setUsers(randomUsers);
    } catch (requestError) {
      setUsers([]);
      setError('Unable to load random users right now. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <section className="page-section user-page">
      <div className="page-heading page-heading--with-action">
        <div>
          <p className="eyebrow">Assignment 2</p>
          <h2>Random User Gallery</h2>
          <p>
            Ten random users are fetched with Axios and displayed in a responsive card grid.
          </p>
        </div>
        <button className="button button--primary" type="button" onClick={loadUsers} disabled={loading}>
          Refresh
        </button>
      </div>

      {loading && <LoadingSpinner />}
      <ErrorMessage message={error} />

      {!loading && !error && (
        <div className="user-grid">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Assignment2;
