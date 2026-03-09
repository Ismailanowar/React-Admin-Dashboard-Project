import { useState } from "react";
import AddMember from "./members/AddMember";
import Members from "./members/Members";

function Member() {
  const [members, setMembers] = useState([]);

  const addMember = (member) => {
    setMembers([...members, member]);
  };

  return (
    <div>
      <h2>Members Page</h2>

      {/* ADD MEMBER FORM */}
      <AddMember addMember={addMember} />

      {/* MEMBERS LIST */}
      <Members members={members} />
    </div>
  );
}

export default Member;