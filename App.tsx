
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="bg-amber-950 text-white py-20">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold serif tracking-tight">Velvet <span className="text-pink-300">&</span> Vanilla</h2>
          <p className="text-amber-100/60 leading-relaxed text-sm">
            Handcrafting moments of sweetness since 2024. Our mission is to provide premium desserts with artisanal quality.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-amber-800 flex items-center justify-center hover:bg-amber-800 transition-colors"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-amber-800 flex items-center justify-center hover:bg-amber-800 transition-colors"><Facebook size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-amber-800 flex items-center justify-center hover:bg-amber-800 transition-colors"><Twitter size={18} /></a>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold serif mb-6">Quick Links</h3>
          <ul className="space-y-4 text-amber-100/60 text-sm">
            <li><a href="#" className="hover:text-pink-300">Shop All</a></li>
            <li><a href="#" className="hover:text-pink-300">Wedding Cakes</a></li>
            <li><a href="#" className="hover:text-pink-300">Corporate Gifting</a></li>
            <li><a href="#" className="hover:text-pink-300">Shipping Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold serif mb-6">Support</h3>
          <ul className="space-y-4 text-amber-100/60 text-sm">
            <li><a href="#" className="hover:text-pink-300">FAQ</a></li>
            <li><a href="#" className="hover:text-pink-300">Returns</a></li>
            <li><a href="#" className="hover:text-pink-300">Contact Us</a></li>
            <li><a href="#" className="hover:text-pink-300">Store Locator</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold serif mb-6">Newsletter</h3>
          <p className="text-amber-100/60 text-sm mb-6">Get secret recipes and early access to seasonal drops.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full bg-amber-900 border-none rounded-xl py-3 pl-4 pr-12 text-sm outline-none"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-pink-300">
              <Mail size={20} />
            </button>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-amber-900 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-amber-100/40 font-medium uppercase tracking-widest">
        <p>© 2024 Velvet & Vanilla. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Accessibility</a>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <Router>
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          <Navbar onOpenCart={() => setIsCartOpen(true)} />
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </Router>
  );
};

export default App;
