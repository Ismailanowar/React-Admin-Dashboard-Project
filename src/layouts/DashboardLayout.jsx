import { Outlet, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function DashboardLayout() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          background: "#1e293b",
          color: "white",
          padding: "20px"
        }}
      >
        <h2>Admin Panel</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" }}>
          <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
          <Link to="/dashboard/members" style={{ color: "white" }}>Members</Link>
          <Link to="/dashboard/profile" style={{ color: "white" }}>Profile</Link>
          <Link to="/dashboard/settings" style={{ color: "white" }}>Settings</Link>
        </nav>
      </div>

      {/* Main Area */}
      <div style={{ flex: 1 }}>

        {/* Top Navbar */}
        <div
          style={{
            background: "#f1f5f9",
            padding: "15px 25px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <Link to="/" style={{ textDecoration: "none" }}>
            ← Back to Website
          </Link>

          <div>
            {user && (
              <>
                <span style={{ marginRight: "15px" }}>
                  👤 {user.email}
                </span>

                <button onClick={logout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>

        {/* Page Content */}
        <div style={{ padding: "25px" }}>
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default DashboardLayout;