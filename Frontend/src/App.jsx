import "./App.css";
import React, { useState, useEffect, useContext } from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import AddProduct from "./components/AddProduct";
import Product from "./components/Product";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./Context/Context";
import AppContext from "./Context/Context";
import UpdateProduct from "./components/UpdateProduct";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


function AppContent() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const { role } = useContext(AppContext);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    console.log("Selected category:", category);
  };
  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);
    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <BrowserRouter>
      <Navbar onSelectCategory={handleCategorySelect}
       />
      <Routes>
        <Route
          path="/"
          element={
            <Home addToCart={addToCart} selectedCategory={selectedCategory}
            />
          }
        />
        <Route 
          path="/add_product" 
          element={role === 'StoreManager' ? <AddProduct /> : <Navigate to="/" />} 
        />
        <Route path="/product" element={<Product  />} />
        <Route path="product/:id" element={<Product  />} />
        <Route 
          path="/cart" 
          element={role === 'Buyer' ? <Cart /> : <Navigate to="/" />} 
        />
        <Route 
          path="/product/update/:id" 
          element={role === 'StoreManager' ? <UpdateProduct /> : <Navigate to="/" />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;