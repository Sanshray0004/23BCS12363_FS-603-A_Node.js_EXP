import React from "react";

const ProductCard = (props) => {
  const { productName, price, description, imageUrl } = props;

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: 8,
      padding: 16,
      maxWidth: 300,
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
    }}>
      <img src={imageUrl} alt={productName} style={{ width: "100%", borderRadius: 8 }} />
      <h3>{productName}</h3>
      <p>{description}</p>
      <strong>Price: ${price}</strong>
    </div>
  );
};

export default ProductCard;