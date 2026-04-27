import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductDetails = () => {
  const { id } = useParams(); // URL se ID nikalne ke liye
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com{id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSingleProduct();
  }, [id]);

  if (loading) return <h2 style={{ textAlign: 'center' }}>Loading details...</h2>;
  if (!product) return <h2 style={{ textAlign: 'center' }}>Product nahi mila!</h2>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px', cursor: 'pointer' }}>
        Go Back
      </button>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          style={{ width: '300px', borderRadius: '10px' }} 
        />
        
        <div style={{ flex: 1 }}>
          <h1>{product.title}</h1>
          <p style={{ fontSize: '1.2rem', color: 'green', fontWeight: 'bold' }}>Price: ${product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Rating:</strong> ⭐ {product.rating}</p>
          <p><strong>Description:</strong> {product.description}</p>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Stock:</strong> {product.stock} items left</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
