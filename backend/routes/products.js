// Rotas de Produtos
// GET /api/products           -> Lista todos os produtos ou pesquisa por nome (?name=)
// GET /api/products/:id       -> Busca produto por ID
// POST /api/products          -> Cria novo produto (name, price, quantity)
// PUT /api/products/:id       -> Atualiza produto por ID
// DELETE /api/products/:id    -> Remove produto por ID
const express = require('express');
const router = express.Router();
const data = require('../data/products_data');
let products = data.products;

// mostra todos os produtos ou pesquisar por nome
router.get('/', (req, res) => {
  const { name } = req.query;

  if (name) {
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(name.toLowerCase())
    );
    return res.json(filtered);
  }

  res.json(products);
});

// produto por id
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }
  res.json(product);
});

// novo produto
router.post('/', (req, res) => {
  const { name, price, quantity } = req.body;
  const newProduct = { id: products.length + 1, name, price, quantity };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// atualizar produto
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, quantity } = req.body;
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }
  product.name = name || product.name;
  product.price = price || product.price;
  product.quantity = quantity || product.quantity;
  res.json(product);
});

// deletar produto
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }
  products.splice(index, 1);
  res.json({ message: "Produto removido com sucesso" });
});

module.exports = router;
