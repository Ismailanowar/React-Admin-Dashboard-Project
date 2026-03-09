import { Outlet, Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function MainLayout() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate(); // 🔥 add this

  // 🔥 improved logout
  const handleLogout = () => {
    logout();            // remove user
    navigate("/");       // redirect to Home page
  };

  return (
    <div>
      <h1>My Complex React Site</h1>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}

        {!user ? (
          <>
            <Link to="/login">Login</Link> |{" "}
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">Dashboard</Link> |{" "}
            <button onClick={handleLogout}>Logout</button> {/* 🔥 updated */}
          </>
        )}
      </nav>

      <hr />
      <Outlet />
    </div>
  );
}

export default MainLayout;