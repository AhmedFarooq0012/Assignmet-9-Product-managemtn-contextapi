import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

const Home = () => {
  // Context se data aur states nikaal rahe hain
  const { products, loading, error } = useContext(ProductContext);

  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading products...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: 'center', color: 'red' }}>{error}</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Product Management App</h1>
      
      {/* 1. Search Bar Component */}
      <SearchBar />

      {/* 2. Product Grid */}
      {products.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '20px',
          marginTop: '20px'
        }}>
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      ) : (
        <h3 style={{ textAlign: 'center', marginTop: '30px' }}>Koi product nahi mila!</h3>
      )}
    </div>
  );
};

export default Home;
