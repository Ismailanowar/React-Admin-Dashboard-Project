import { useState } from "react";

function Settings() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();

    const settings = {
      name,
      password,
      darkMode,
    };

    localStorage.setItem("userSettings", JSON.stringify(settings));

    alert("Settings saved successfully!");
  };

  return (
    <div>
      <h2>Account Settings</h2>

      <form onSubmit={handleSave} style={{ maxWidth: "400px" }}>
        
        <div style={{ marginBottom: "10px" }}>
          <label>Name</label>
          <br />
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Change Password</label>
          <br />
          <input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            Enable Dark Mode
          </label>
        </div>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  );
}

export default Settings;