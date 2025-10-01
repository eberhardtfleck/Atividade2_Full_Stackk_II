import React, { useState, useEffect } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";

function ProductsList() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", quantity: "" });
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    api.post("/products", newProduct)
      .then(() => {
        fetchProducts();
        setNewProduct({ name: "", price: "", quantity: "" });
      })
      .catch(err => console.error(err));
  };

  const handleDeleteProduct = (id) => {
    api.delete(`/products/${id}`)
      .then(() => fetchProducts())
      .catch(err => console.error(err));
  };

  const handleEditProduct = (e) => {
    e.preventDefault();
    api.put(`/products/${editingProduct.id}`, editingProduct)
      .then(() => {
        fetchProducts();
        setEditingProduct(null);
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h1>Lista de Produtos</h1>
      <form onSubmit={handleAddProduct}>
        <input
          type="text"
          placeholder="Nome"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Preço"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input
          type="number"
          placeholder="Quantidade"
          value={newProduct.quantity}
          onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
        />
        <button type="submit">Adicionar Produto</button>
      </form>

      <ul className="products-list">
        {products.map(product => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.name}</Link> - Preço: R$ {product.price} - Estoque: {product.quantity}
            <div>
              <button onClick={() => handleDeleteProduct(product.id)}>Remover</button>
              <button onClick={() => setEditingProduct(product)}>Editar</button>
            </div>
          </li>
        ))}
      </ul>

      {editingProduct && (
        <form onSubmit={handleEditProduct}>
          <input
            type="text"
            placeholder="Nome"
            value={editingProduct.name}
            onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Preço"
            value={editingProduct.price}
            onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
          />
          <input
            type="number"
            placeholder="Quantidade"
            value={editingProduct.quantity}
            onChange={(e) => setEditingProduct({ ...editingProduct, quantity: e.target.value })}
          />
          <button type="submit">Salvar Alterações</button>
          <button type="button" onClick={() => setEditingProduct(null)}>Cancelar</button>
        </form>
      )}
    </div>
  );
}

export default ProductsList;
