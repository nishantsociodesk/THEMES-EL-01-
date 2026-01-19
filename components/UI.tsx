import React from 'react';
import { Product } from '../types';
import { Star, Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'secondary' }> = ({ 
  className = '', 
  variant = 'primary', 
  children, 
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 border text-sm font-medium rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200";
  
  const variants = {
    primary: "border-transparent text-white bg-teal-600 hover:bg-teal-700 focus:ring-teal-500 shadow-teal-200/50",
    secondary: "border-transparent text-teal-900 bg-teal-100 hover:bg-teal-200 focus:ring-teal-500",
    outline: "border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-teal-500"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
        </Link>
        <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-pink-400 transition-colors backdrop-blur-sm">
          <Heart size={18} />
        </button>
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            New
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <p className="text-xs text-teal-600 font-semibold tracking-wide uppercase">{product.category}</p>
          <div className="flex items-center text-amber-400 text-xs font-bold">
            <Star size={12} fill="currentColor" className="mr-1" />
            {product.rating} <span className="text-gray-400 ml-1 font-normal">({product.reviews})</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-lg font-serif font-semibold text-gray-900 mb-1 group-hover:text-teal-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-medium text-gray-900">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="p-2 rounded-full bg-gray-50 text-gray-600 hover:bg-teal-600 hover:text-white transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const SectionHeader: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ title, subtitle, centered = false }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">{title}</h2>
    {subtitle && <p className="text-gray-500 text-lg max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);