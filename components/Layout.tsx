import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, User, Search, Leaf } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Shop All', path: '/shop' },
    { name: 'Our Story', path: '/' }, // Placeholder
    { name: 'Journal', path: '/' }, // Placeholder
    { name: 'Admin', path: '/admin' }, // For demo access
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-teal-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Leaf className="text-teal-600" size={24} />
              <span className="font-serif text-2xl font-bold text-gray-900 tracking-tight">EVOC LABS</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors ${location.pathname === link.path
                    ? 'text-teal-600'
                    : 'text-gray-600 hover:text-teal-600'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-400 hover:text-teal-600 hidden sm:block">
              <Search size={20} />
            </button>
            <Link to="/account" className="text-gray-400 hover:text-teal-600">
              <User size={20} />
            </Link>
            <Link to="/cart" className="text-gray-400 hover:text-teal-600 relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-teal-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-teal-600 hover:bg-gray-50 rounded-md"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="text-teal-500" size={20} />
              <span className="font-serif text-xl font-bold">EVOC LABS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium organic wellness products grounded in nature and backed by science.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-beige">Shop</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/shop" className="hover:text-teal-400">All Products</Link></li>
              <li><Link to="/shop" className="hover:text-teal-400">Tinctures</Link></li>
              <li><Link to="/shop" className="hover:text-teal-400">Pet Wellness</Link></li>
              <li><Link to="/shop" className="hover:text-teal-400">Bundles</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-beige">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-teal-400">FAQ</a></li>
              <li><a href="#" className="hover:text-teal-400">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-teal-400">Contact Us</a></li>
              <li><a href="#" className="hover:text-teal-400">Track Order</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-beige">Stay Connected</h4>
            <p className="text-gray-400 text-sm mb-4">Join our newsletter for 10% off.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter email"
                className="bg-gray-800 text-white px-4 py-2 text-sm rounded-l-md focus:outline-none focus:ring-1 focus:ring-teal-500 w-full"
              />
              <button className="bg-teal-600 px-4 py-2 rounded-r-md text-sm font-semibold hover:bg-teal-700 transition">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-xs">
          <p>&copy; 2023 EVOC LABS Wellness. All rights reserved.</p>
          <p className="mt-2">Disclaimer: These statements have not been evaluated by the FDA.</p>
        </div>
      </div>
    </footer>
  );
};