// Rotas de Usuários
// GET /api/users           -> Lista todos os usuários
// GET /api/users/:id       -> Busca usuário por ID
// POST /api/users          -> Cria novo usuário (name, password, type)
// PUT /api/users/:id       -> Atualiza usuário por ID
// DELETE /api/users/:id    -> Remove usuário por ID
const express = require('express');
const router = express.Router();
let users = require('../data/users_data');

// lista todos os usuarios
router.get('/', (req, res) => {
  res.json(users);
});

// obter usuario por ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }
  res.json(user);
});

// criar novo usuario
router.post('/', (req, res) => {
  const { name, password, type } = req.body;

  if (!name || !password || !type) {
    return res.status(400).json({ message: "Campos obrigatórios: name, password, type" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    password,
    type
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// atualizar usuario existente
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, password, type } = req.body;

  const user = users.find(u => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  user.name = name || user.name;
  user.password = password || user.password;
  user.type = type || user.type;

  res.json(user);
});

// excluir usuario
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  users.splice(index, 1);
  res.json({ message: "Usuário removido com sucesso" });
});

module.exports = router;
