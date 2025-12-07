import React from 'react';
import './CategoryBar.css'; // Import the CSS file

function CategoryBar({ onSelectCategory }) {
  const categories = [
    'All', // Added 'All' category to reset filter
    'Cars',
    'Motorcycles',
    'Mobile Phones',
    'Houses',
    'TV - Video - Audio',
    'Tablets',
    'Land & Plots'
  ];

  return (
    <div className="category-bar">
      <ul className="category-list">
        {categories.map(category => (
          <li key={category} onClick={() => onSelectCategory(category)}>
            {category}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryBar;

