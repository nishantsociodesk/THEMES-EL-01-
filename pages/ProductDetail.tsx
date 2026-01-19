import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product, CartItem } from '../types';
import { Button } from '../components/UI';
import { Star, Truck, ShieldCheck, RefreshCw, Minus, Plus } from 'lucide-react';

interface ProductDetailProps {
  addToCart: (product: Product, quantity: number, subscriptionType: 'one-time' | 'weekly' | 'monthly') => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [quantity, setQuantity] = useState(1);
  const [subType, setSubType] = useState<'one-time' | 'weekly' | 'monthly'>('one-time');
  const [frequency, setFrequency] = useState<'weekly' | 'monthly'>('monthly');

  if (!product) {
    return <div className="p-20 text-center">Product not found</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, subType);
    // Optional: navigate to cart or show toast
  };

  const handleSubscriptionSelect = () => {
    setSubType(frequency);
  };

  const handleFrequencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value as 'weekly' | 'monthly';
    setFrequency(val);
    setSubType(val);
  };

  const discountedPrice = (product.price * 0.85).toFixed(2);
  const isSubscription = subType !== 'one-time';

  return (
    <div className="bg-white min-h-screen pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-teal-600 mb-8 flex items-center gap-2 text-sm">
           &larr; Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Gallery */}
          <div className="space-y-4">
             <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-sm">
               <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
             </div>
             <div className="grid grid-cols-4 gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="aspect-square bg-gray-50 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-teal-500">
                     <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                  </div>
                ))}
             </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <span className="text-teal-600 font-bold uppercase tracking-wide text-xs bg-teal-50 px-2 py-1 rounded">{product.category}</span>
                 {product.rating > 4.5 && <span className="text-amber-500 flex text-xs font-bold"><Star size={14} fill="currentColor" className="mr-1"/> Bestseller</span>}
              </div>
              <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i >= Math.floor(product.rating) ? "text-gray-300" : ""} />
                  ))}
                </div>
                <span className="text-gray-500 text-sm">{product.reviews} verified reviews</span>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="h-px bg-gray-200" />

            {/* Purchase Options */}
            <div className="space-y-4">
               {/* One-time */}
               <div 
                 onClick={() => setSubType('one-time')}
                 className={`border rounded-xl p-4 cursor-pointer flex justify-between items-start transition-all ${subType === 'one-time' ? 'border-teal-600 bg-teal-50 ring-1 ring-teal-600' : 'border-gray-200 hover:border-gray-300'}`}
               >
                 <div className="flex items-center gap-3">
                   <div className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center ${subType === 'one-time' ? 'border-teal-600' : 'border-gray-400'}`}>
                      {subType === 'one-time' && <div className="w-3 h-3 bg-teal-600 rounded-full" />}
                   </div>
                   <div>
                     <span className="font-medium text-gray-900 block">One-time purchase</span>
                     <span className="text-sm text-gray-500">Standard shipping rates apply</span>
                   </div>
                 </div>
                 <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
               </div>

               {/* Subscription */}
               <div 
                 onClick={handleSubscriptionSelect}
                 className={`border rounded-xl p-4 cursor-pointer transition-all ${isSubscription ? 'border-teal-600 bg-teal-50 ring-1 ring-teal-600' : 'border-gray-200 hover:border-gray-300'}`}
               >
                 <div className="flex justify-between items-start mb-2">
                   <div className="flex items-center gap-3">
                     <div className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center ${isSubscription ? 'border-teal-600' : 'border-gray-400'}`}>
                        {isSubscription && <div className="w-3 h-3 bg-teal-600 rounded-full" />}
                     </div>
                     <div>
                       <div className="font-medium text-gray-900 flex items-center gap-2">
                         Subscribe & Save 15% 
                         <span className="bg-pink-100 text-pink-600 text-[10px] font-bold px-2 py-0.5 rounded-full">MOST POPULAR</span>
                       </div>
                       <p className="text-xs text-gray-500">Delivered {frequency === 'weekly' ? 'weekly' : 'monthly'} • Cancel anytime</p>
                     </div>
                   </div>
                   <div className="text-right">
                      <span className="block font-bold text-teal-700">${discountedPrice}</span>
                      <span className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</span>
                   </div>
                 </div>

                 {isSubscription && (
                   <div className="ml-8 mt-3 pl-1">
                      <select 
                        value={frequency}
                        onChange={handleFrequencyChange}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-colors"
                      >
                        <option value="weekly">Deliver Every 1 Week</option>
                        <option value="monthly">Deliver Every 4 Weeks (Monthly)</option>
                      </select>
                   </div>
                 )}
               </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
               <div className="flex items-center border border-gray-300 rounded-full w-full sm:w-32 justify-between px-4 py-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-500 hover:text-teal-600"><Minus size={18}/></button>
                  <span className="font-medium text-gray-900">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="text-gray-500 hover:text-teal-600"><Plus size={18}/></button>
               </div>
               <Button className="flex-1 text-lg" onClick={handleAddToCart}>
                 Add to Cart - ${(isSubscription ? parseFloat(discountedPrice) * quantity : product.price * quantity).toFixed(2)}
               </Button>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 pt-6">
               <div className="flex items-center gap-2">
                 <Truck className="text-teal-600" size={18} /> Free shipping over $75
               </div>
               <div className="flex items-center gap-2">
                 <RefreshCw className="text-teal-600" size={18} /> 30-day returns
               </div>
               <div className="flex items-center gap-2">
                 <ShieldCheck className="text-teal-600" size={18} /> Medical grade purity
               </div>
            </div>

            {/* Accordion Style Info (Static for demo) */}
            <div className="border-t border-gray-200 pt-6 mt-6 space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Benefits</h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-1">
                  {product.benefits.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Ingredients</h3>
                <p className="text-gray-600">{product.ingredients}</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;