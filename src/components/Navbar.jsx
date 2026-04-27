import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#333', color: '#fff' }}>
      <h2>Product App</h2>
      <div>
        <Link to="/" style={{ color: '#fff', marginRight: '15px', textDecoration: 'none' }}>Home</Link>
        <Link to="/add" style={{ color: '#fff', textDecoration: 'none' }}>Add Product</Link>
      </div>
    </nav>
  );
};

export default Navbar;
