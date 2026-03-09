import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddMember() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) return;

    const existing = JSON.parse(localStorage.getItem("members")) || [];

    const updated = [...existing, { name, email }];

    localStorage.setItem("members", JSON.stringify(updated));
    
    toast.success("Member added successfully!");


    navigate("/dashboard/members");
  };

  return (
    <div>
      <h2>Add Member</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Member Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Member Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button type="submit">Save Member</button>
      </form>
    </div>
  );
}

export default AddMember;