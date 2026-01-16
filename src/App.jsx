import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

// Context Import
import CartContext from './context/CartContext';

// Components Import
import Header from './components/Header';
import Footer from './components/Footer';

// Pages Import
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import ProductDetail from './pages/ProductDetail';

const App = () => {
  // 1. Global Cart State
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState('all');

  // 2. Logic: Item ko cart mein add karna (Arrow Function)
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  // 3. Logic: Index ke zariye item remove karna (Sir's Pattern)
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    // 4. Context Provider: Poori App ko data provide karna
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, category, setCategory }}>
      
      {/* Main Container with Sticky Header support */}
      <div className="min-h-screen flex flex-col font-sans">
        
        {/* Navigation Bar (Har page par nazar aayega) */}
        <Header />

        {/* Dynamic Page Content Section */}
        <main className="flex-grow:1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>

        
        <Footer />
        
      </div>

    </CartContext.Provider>
  );
};

export default App;