import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css'; // Import the CSS file

function ProductList({ products }) {
  return (
    <div className="product-list-grid"> {/* Apply the grid class */}
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;

