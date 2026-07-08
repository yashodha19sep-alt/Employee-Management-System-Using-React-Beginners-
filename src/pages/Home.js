import useUsers from "../hooks/userUsers";

function Home({ totalEmployees , totalUsers}) {
 const { users, loading, error } = useUsers();
  return (
    <div>
      <h1>Employee Management System</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Employees</h3>
          <p>{totalEmployees}</p>
        </div>

        <div className="card">
          <h3>Total API Users</h3>
          <p> {users.length}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;