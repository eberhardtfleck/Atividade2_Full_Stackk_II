import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <p>Carregando...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>Preço: {product.price}</p>
    </div>
  );
}

export default ProductDetails;
