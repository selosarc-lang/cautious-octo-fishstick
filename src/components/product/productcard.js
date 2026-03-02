import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <img src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb" alt="" />
      <h4>{product.name}</h4>
      <p>{product.price}</p>
    </div>
  );
};

export default ProductCard;