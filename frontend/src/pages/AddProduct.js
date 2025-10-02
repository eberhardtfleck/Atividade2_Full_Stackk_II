import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function AddProduct() {
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: "", price: "", quantity: "" });

  const handleAdd = (e) => {
    e.preventDefault();
    api.post(`/products`, product)
      .then(() => navigate("/products"))
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h1>Adicionar Produto</h1>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Nome"
          value={product.name}
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Preço"
          value={product.price}
          onChange={(e) => setProduct({ ...product, price: e.target.value })}
        />
        <input
          type="number"
          placeholder="Quantidade"
          value={product.quantity}
          onChange={(e) => setProduct({ ...product, quantity: e.target.value })}
        />
        <button type="submit">Adicionar Produto</button>
        <button type="button" onClick={() => navigate("/products")}>Cancelar</button>
      </form>
    </div>
  );
}

export default AddProduct;