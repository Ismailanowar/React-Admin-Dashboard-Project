import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Members() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    const savedMembers = JSON.parse(localStorage.getItem("members")) || [];
    setMembers(savedMembers);
  }, []);

  const deleteMember = (index) => {
    const updated = members.filter((_, i) => i !== index);
    setMembers(updated);
    localStorage.setItem("members", JSON.stringify(updated));
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditName(members[index].name);
    setEditEmail(members[index].email);
  };

  const saveEdit = () => {
    const updated = [...members];
    updated[editIndex] = { name: editName, email: editEmail };

    setMembers(updated);
    localStorage.setItem("members", JSON.stringify(updated));
    setEditIndex(null);
  };

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h2>Members Management</h2>

      <Link to="/dashboard/members/add">
        <button>Add Member</button>
      </Link>

      <br /><br />

      <input
        type="text"
        placeholder="Search member..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {filteredMembers.length === 0 ? (
        <p>No members found.</p>
      ) : (
        <table border="1" cellPadding="10">

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredMembers.map((member, index) => (
              <tr key={index}>
                <td>{index + 1}</td>

                <td>
                  {editIndex === index ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    member.name
                  )}
                </td>

                <td>
                  {editIndex === index ? (
                    <input
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                    />
                  ) : (
                    member.email
                  )}
                </td>

                <td>
                  {editIndex === index ? (
                    <button onClick={saveEdit}>Save</button>
                  ) : (
                    <>
                      <button onClick={() => startEdit(index)}>Edit</button>
                      <button onClick={() => deleteMember(index)}>Delete</button>
                    </>
                  )}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
}

export default Members;