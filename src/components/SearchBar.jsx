import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';

const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useContext(ProductContext);

  return (
    <div style={{ margin: '20px 0' }}>
      <input
        type="text"
        placeholder="Search products by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
    </div>
  );
};

export default SearchBar;
