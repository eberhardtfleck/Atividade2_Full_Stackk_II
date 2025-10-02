import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: "", price: "", quantity: "" });

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleEdit = (e) => {
    e.preventDefault();
    api.put(`/products/${id}`, product)
      .then(() => navigate("/products"))
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h1>Editar Produto</h1>
      <form onSubmit={handleEdit}>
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
        <button type="submit">Salvar Alterações</button>
        <button type="button" onClick={() => navigate("/products")}>Cancelar</button>
      </form>
    </div>
  );
}

export default EditProduct;