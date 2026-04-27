import React, { createContext, useState, useEffect } from "react"; // 1. createContext small 'c'
import axios from 'axios';

export const ProductContext = createContext(); // 2. createContext() fix

export const ProductProvider = ({ children }) => {
    const [products, setproducts] = useState([]);
    const [loading, setloading] = useState(false);
    const [error, seterror] = useState(null);
    const [searchTerm, setSearchTerm] = useState(""); // 3. Name consistent rakhein

    const API_URL = "https://dummyjson.com"; // 4. Direct products URL dein

   const fetchProducts = async () => {
    setloading(true); // assignment (=) nahi, function call () use karein
    try {
        // Yaad rakhein: variable API_URL use karein, "API_URL" string nahi
        const res = await axios.get("https://dummyjson.com/products");
        
        // Data path check karein: res.data.products (Array yahan hai)
        setproducts(res.data.products);
        seterror(null); 
    } catch (error) {
        console.error("API Fetching Error:", error);
        seterror("Server se data nahi mil raha");
    } finally {
        setloading(false);
    }
};


    useEffect(() => {
        fetchProducts(); // 7. Function call karein properly
    }, []);

const addProduct = (newProduct) => {
    const newProd = { ...newProduct, id: Date.now() }; // Temporary ID using timestamp
    setproducts((prev) => [newProd, ...prev]); 
    console.log("Naya Product Add Hogaya:", newProd);
};


  const deleteProduct = async (id) => {
    try {
        // Direct full URL use karein taake variables ka masla na ho
        await axios.delete(`https://dummyjson.com{id}`);
        
        // UI update hamesha try ke andar rakhein
        setproducts((prev) => prev.filter(p => p.id !== id));
        alert("Deleted from UI!"); 
    } catch (err) {
        console.error("Detailed Error:", err.message);
        // Agar API error de, tab bhi UI se hata dein (Testing ke liye)
        setproducts((prev) => prev.filter(p => p.id !== id));
    }
};


    // 8. Update function miss tha, placeholder add kar dein
    const updateProduct = (id, data) => {
        setproducts(products.map(p => p.id === id ? { ...p, ...data } : p));
    };

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase() )
    )||[];

    return (
        <ProductContext.Provider value={{
            products: filteredProducts,
            loading,
            error,
            searchTerm,
            setSearchTerm,
            addProduct,
            updateProduct,
            deleteProduct
        }}>
            {children}
        </ProductContext.Provider>
    );
};
