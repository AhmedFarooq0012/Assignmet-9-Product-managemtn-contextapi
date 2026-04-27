import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const AddEditForm = () => {
  const { id } = useParams(); // URL se ID check karne ke liye
  const navigate = useNavigate();
  const { products, addProduct, updateProduct } = useContext(ProductContext);

  // Initial State
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    thumbnail: 'https://placeholder.com' // Default image
  });

  // Agar ID hai to data pre-fill karo (Edit Mode)
  useEffect(() => {
    if (id) {
      const productToEdit = products.find((p) => p.id === parseInt(id));
      if (productToEdit) {
        setFormData(productToEdit);
      }
    }
  }, [id, products]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (id) {
      // Edit Logic
      await updateProduct(parseInt(id), formData);
      alert("Product update ho gaya!");
    } else {
      // Add Logic
      addProduct(formData);
      alert("Product add ho gaya!");
    }
    
    navigate('/'); // Wapis Home page par bhej dena
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
      <h2 style={{ textAlign: 'center' }}>{id ? 'Edit Product' : 'Add New Product'}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label>Product Title:</label>
          <input 
            type="text" name="title" value={formData.title} onChange={handleChange} required 
            style={{ width: '100%', padding: '8px', border: '1px solid black' }} 
          />
        </div>

        <div>
          <label>Price ($):</label>
          <input 
            type="number" name="price" value={formData.price} onChange={handleChange} required 
            style={{ width: '100%', padding: '8px', border: '1px solid black' }} 
          />
        </div>

        <div>
          <label>Category:</label>
          <input 
            type="text" name="category" value={formData.category} onChange={handleChange} 
            style={{ width: '100%', padding: '8px', border: '1px solid black' }} 
          />
        </div>

        <div>
          <label>Description:</label>
          <textarea 
            name="description" value={formData.description} onChange={handleChange} 
            style={{ width: '100%', padding: '8px', height: '80px', border: '1px solid black' }} 
          />
        </div>

        <button type="submit" style={{ padding: '10px', background: 'green', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>
          {id ? 'Update Product' : 'Save Product'}
        </button>
        
        <button type="button" onClick={() => navigate('/')} style={{ background: 'transparent', border: 'none', color: 'blue', cursor: 'pointer' }}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddEditForm;
