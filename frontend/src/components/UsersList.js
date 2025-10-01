import React, { useState, useEffect } from "react";
import api from "../api/api";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", password: "", type: "" });
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    api.get("/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    api.post("/users", newUser)
      .then(() => {
        fetchUsers();
        setNewUser({ name: "", password: "", type: "" });
      })
      .catch(err => console.error(err));
  };

  const handleDeleteUser = (id) => {
    api.delete(`/users/${id}`)
      .then(() => fetchUsers())
      .catch(err => console.error(err));
  };

  const handleEditUser = (e) => {
    e.preventDefault();
    api.put(`/users/${editingUser.id}`, editingUser)
      .then(() => {
        fetchUsers();
        setEditingUser(null);
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h1>Lista de Usuários</h1>

      <form onSubmit={handleAddUser}>
        <input
          type="text"
          placeholder="Nome"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="password"
          placeholder="Senha"
          value={newUser.password}
          onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
        />
        <input
          type="text"
          placeholder="Tipo"
          value={newUser.type}
          onChange={(e) => setNewUser({ ...newUser, type: e.target.value })}
        />
        <button type="submit">Adicionar Usuário</button>
      </form>

      <ul className="products-list">
        {users.map(user => (
          <li key={user.id}>
            {user.name} - Tipo: {user.type}
            <div>
              <button onClick={() => handleDeleteUser(user.id)}>Remover</button>
              <button onClick={() => setEditingUser(user)}>Editar</button>
            </div>
          </li>
        ))}
      </ul>

      {editingUser && (
        <form onSubmit={handleEditUser}>
          <input
            type="text"
            placeholder="Nome"
            value={editingUser.name}
            onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
          />
          <input
            type="password"
            placeholder="Senha"
            value={editingUser.password}
            onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
          />
          <input
            type="text"
            placeholder="Tipo"
            value={editingUser.type}
            onChange={(e) => setEditingUser({ ...editingUser, type: e.target.value })}
          />
          <button type="submit">Salvar Alterações</button>
          <button type="button" onClick={() => setEditingUser(null)}>Cancelar</button>
        </form>
      )}
    </div>
  );
}

export default UsersList;
