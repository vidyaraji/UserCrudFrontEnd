import React, { useEffect, useState } from "react";
import { getUsers, addUser, deleteUser } from "./api";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async () => {
    await addUser(form);
    loadUsers();
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  return (
    <div className="crudApp">
      <h2>User CRUD</h2>

      <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})}/>
      <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})}/>
      <input placeholder="Age" onChange={(e) => setForm({...form, age: e.target.value})}/>

      <button onClick={handleSubmit}>Add</button>

      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} - {u.email}
            <button onClick={() => handleDelete(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;