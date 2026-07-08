import { Link } from "react-router-dom";


function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Menu</h2>

      <ul>
        <li>
          <Link to="/home">Home</Link>
        </li>

        <li>
          <Link to="/employees">Employee Management</Link>
        </li>

        <li>
          <Link to="/users">Get Users</Link>
        </li>

        <li>
          <Link to="/user-types">User Types</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
