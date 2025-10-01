import React from "react";
import ProductCard from "./ProductCard";

export default function App() {
  const productData = {
    productName: "Wireless Headphones",
    price: 59.99,
    description: "High-quality wireless headphones with noise cancellation.",
    imageUrl: "https://example.com/headphones.jpg"
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Product Details</h2>
      <ProductCard {...productData} />
    </div>
  );
}