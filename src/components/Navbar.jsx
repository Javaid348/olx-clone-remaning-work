import React from 'react';
import './Navbar.css'; // Import the CSS file

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">OLX Clone</div>
        <div className="navbar-links">
          <a href="#home" onClick={(e) => { e.preventDefault(); console.log('Home clicked'); }}>Home</a>
          <a href="#categories" onClick={(e) => { e.preventDefault(); console.log('Categories clicked'); }}>Categories</a>
          <a href="#post-ad" onClick={(e) => { e.preventDefault(); console.log('Post Ad clicked'); }}>Post Ad</a>
          <a href="#login" onClick={(e) => { e.preventDefault(); console.log('Login clicked'); }}>Login</a>
        </div>
        <input type="text" placeholder="Search..." className="navbar-search" />
      </div>
    </nav>
  );
}

export default Navbar;

