import { createContext, useState } from "react";

export const MembersContext = createContext();

export function MembersProvider({ children }) {
  const [members, setMembers] = useState([
    { id: 1, name: "John Doe", email: "john@test.com" },
    { id: 2, name: "Jane Smith", email: "jane@test.com" }
  ]);

  const addMember = (member) => {
    setMembers([...members, member]);
  };

  const deleteMember = (id) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  return (
    <MembersContext.Provider value={{ members, addMember, deleteMember }}>
      {children}
    </MembersContext.Provider>
  );
}