function UserCard({ user }) {
  return (
    <article className="user-card">
      <img src={user.avatar} alt={user.fullName} />
      <div>
        <h3>{user.fullName}</h3>
        <p>{user.email}</p>
        <span>{user.country}</span>
      </div>
    </article>
  );
}

export default UserCard;
