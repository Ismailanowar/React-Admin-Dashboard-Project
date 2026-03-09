import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h2>User Profile</h2>

      {!user ? (
        <p>No user logged in.</p>
      ) : (
        <div style={{
          background: "#f4f4f4",
          padding: "20px",
          borderRadius: "8px",
          width: "350px"
        }}>
          <h3>Account Information</h3>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Status:</strong> Active User
          </p>

          <p>
            <strong>Role:</strong> Member
          </p>

        </div>
      )}
    </div>
  );
}

export default Profile;