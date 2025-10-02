import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    api.get("/users")
      .then(res => setUsers(res.data))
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

      <button>
        <Link to="/users/add">Adicionar Usuário</Link>
      </button>

      <ul className="products-list">
        {users.map(user => (
          <li key={user.id}>
            {user.name} - Tipo: {user.type}
            <div>
              <button onClick={() => handleDeleteUser(user.id)}>Remover</button>
              <button>
                <Link to={`/users/edit/${user.id}`}>Editar</Link>
              </button>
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
