import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to My React Dashboard Site</h1>

      <p>
        This is a modern React application with authentication, dashboard,
        and member management system.
      </p>

      <h2>Features</h2>

      <ul>
        <li>User Login & Registration</li>
        <li>Protected Dashboard</li>
        <li>Members Management</li>
        <li>Add / Edit / Delete Members</li>
        <li>Admin Dashboard Layout</li>
      </ul>

      <br />

      <Link to="/dashboard">
        <button>Go to Dashboard</button>
      </Link>
    </div>
  );
}

export default Home;