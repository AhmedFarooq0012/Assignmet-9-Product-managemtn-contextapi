import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const ProductCard = ({ product }) => {
  const { deleteProduct } = useContext(ProductContext);

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', textAlign: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <img src={product.thumbnail} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      <h4 style={{ margin: '10px 0' }}>{product.title}</h4>
      <p style={{ fontWeight: 'bold' }}>${product.price}</p>
      
      <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-around' }}>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'blue' }}>View</Link>
        <Link to={`/edit/${product.id}`} style={{ textDecoration: 'none', color: 'orange' }}>Edit</Link>
        <button 
          onClick={() => deleteProduct(product.id)} 
          style={{ background: 'red', color: 'white', border: 'none', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
