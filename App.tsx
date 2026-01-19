import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Product, CartItem } from './types';
import { Navbar, Footer } from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Admin from './pages/Admin';

// Helper to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product, quantity = 1, subscription: 'one-time' | 'weekly' | 'monthly' = 'one-time') => {
    setCartItems(prev => {
      // Simple check to stack items with same ID and Subscription type
      const existing = prev.find(item => item.id === product.id && item.subscription === subscription);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.subscription === subscription)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, subscription }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => {
      let price = item.price;
      if (item.subscription !== 'one-time') {
        price = price * 0.85; // 15% discount logic duplicated for simplicity
      }
      return sum + (price * item.quantity);
    }, 0);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={
          <div className="flex flex-col min-h-screen">
            <Navbar cartCount={cartCount} />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home addToCart={(p) => addToCart(p)} />} />
                <Route path="/shop" element={<Shop addToCart={(p) => addToCart(p)} />} />
                <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
                <Route path="/cart" element={
                  <Cart 
                    items={cartItems} 
                    updateQuantity={updateQuantity} 
                    removeItem={removeItem} 
                    total={calculateTotal()}
                  />
                } />
                <Route path="/account" element={<div className="p-20 text-center">User Account (Coming Soon in v1.1)</div>} />
              </Routes>
            </main>
            <Footer />
          </div>
        } />
      </Routes>
    </HashRouter>
  );
};

export default App;