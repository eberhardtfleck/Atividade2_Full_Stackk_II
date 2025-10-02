import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", password: "", type: "" });

  useEffect(() => {
    api.get(`/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleEdit = (e) => {
    e.preventDefault();
    api.put(`/users/${id}`, user)
      .then(() => navigate("/users"))
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h1>Editar Usuário</h1>
      <form onSubmit={handleEdit}>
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
        <button type="submit">Salvar Alterações</button>
        <button type="button" onClick={() => navigate("/users")}>Cancelar</button>
      </form>
    </div>
  );
}

export default EditUser;