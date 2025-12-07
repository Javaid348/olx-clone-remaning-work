import React from 'react';
import './ProductCard.css'; // Import the CSS file

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <div className="product-card-details">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-price">{product.price}</p>
        <p className="product-card-location">{product.location}</p>
      </div>
    </div>
  );
}

export default ProductCard;

