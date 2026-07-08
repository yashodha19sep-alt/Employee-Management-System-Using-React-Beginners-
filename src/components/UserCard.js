import UserCard from "../components/UserCard";

function Users() {
  const { users, loading, error } = useUsers();

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
export default Users;