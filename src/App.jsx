import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import AddEditForm from './pages/AddEditForm';

// Components
import Navbar from './components/Navbar';

// Style (Optional: Agar aapne koi global CSS banayi hai)
import './App.css';

function App() {
  return (
    
    <Router>
      <div className="App">
        {/* Navbar hamesha top par rahegi */}
        <Navbar />

        {/* Main Content Area */}
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
          <Routes>
            {/* Product Listing Page */}
            <Route path="/" element={<Home />} />

            {/* View Single Product Details */}
            <Route path="/product/:id" element={<ProductDetails />} />

            {/* Add New Product */}
            <Route path="/add" element={<AddEditForm />} />

            {/* Edit Existing Product */}
            <Route path="/edit/:id" element={<AddEditForm />} />

            {/* 404 Page (Optional) */}
            <Route path="*" element={<h2 style={{ textAlign: 'center', marginTop: '50px' }}>404 - Page Not Found</h2>} />
          </Routes>
        </div>
      </div>
    </Router>
    
  );
}

export default App;
