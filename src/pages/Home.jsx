import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import CategoryBar from '../components/CategoryBar';
import ProductList from '../components/ProductList';
import allProducts from '../data/products'; // Renamed to avoid conflict with filtered 'products'

function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
  };

  const filteredProducts = selectedCategory === 'All'
    ? allProducts
    : allProducts.filter(product => product.category === selectedCategory); // Assuming products have a 'category' field

  return (
    <div>
      <Navbar />
      <CategoryBar onSelectCategory={handleSelectCategory} />
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default Home;

