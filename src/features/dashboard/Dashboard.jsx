function Dashboard() {
  const members = JSON.parse(localStorage.getItem("members")) || [];

  return (
    <div>
      <h2>Dashboard Overview</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

        <div style={{
          padding: "20px",
          background: "#f4f4f4",
          borderRadius: "8px",
          width: "200px"
        }}>
          <h3>Total Members</h3>
          <p style={{ fontSize: "24px" }}>{members.length}</p>
        </div>

        <div style={{
          padding: "20px",
          background: "#f4f4f4",
          borderRadius: "8px",
          width: "200px"
        }}>
          <h3>Active Users</h3>
          <p style={{ fontSize: "24px" }}>{members.length}</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;