import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function AddUser() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", password: "", type: "" });

  const handleAdd = (e) => {
    e.preventDefault();
    api.post(`/users`, user)
      .then(() => navigate("/users"))
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h1>Adicionar Usuário</h1>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Nome"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="password"
          placeholder="Senha"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        <input
          type="text"
          placeholder="Tipo"
          value={user.type}
          onChange={(e) => setUser({ ...user, type: e.target.value })}
        />
        <button type="submit">Adicionar Usuário</button>
        <button type="button" onClick={() => navigate("/users")}>Cancelar</button>
      </form>
    </div>
  );
}

export default AddUser;