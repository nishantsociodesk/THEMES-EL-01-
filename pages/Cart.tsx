import React, { useState } from 'react';
import { CartItem } from '../types';
import { Button } from '../components/UI';
import { Trash2, Lock, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CartProps {
  items: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  total: number;
}

const Cart: React.FC<CartProps> = ({ items, updateQuantity, removeItem, total }) => {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [promoCode, setPromoCode] = useState('');
  
  // Checkout Form State
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    zip: '',
    city: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const shippingCost = total > 75 ? 0 : 9.99;
  const finalTotal = total + shippingCost;

  if (items.length === 0 && step === 'cart') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any wellness products yet.</p>
        <Link to="/shop">
          <Button>Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">
          {step === 'cart' ? 'Shopping Cart' : 'Secure Checkout'}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-7">
            {step === 'cart' ? (
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <ul className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <li key={`${item.id}-${item.subscription}`} className="p-6 flex gap-6">
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md bg-gray-100" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-medium text-gray-900 text-lg">{item.name}</h3>
                          <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        {item.subscription !== 'one-time' && (
                          <span className="inline-block text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded-md mb-2">
                             {item.subscription === 'monthly' ? 'Monthly Plan (-15%)' : 'Weekly Plan'}
                          </span>
                        )}
                        <p className="text-sm text-gray-500 mb-4">{item.category}</p>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center border border-gray-200 rounded-lg">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-2 text-gray-500 hover:text-teal-600"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="px-2 text-sm font-medium">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-2 text-gray-500 hover:text-teal-600"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              // Checkout Form
              <div className="bg-white rounded-2xl shadow-sm p-8 space-y-6 animate-fade-in">
                <div>
                   <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
                   <input 
                      type="email" name="email" placeholder="Email Address" 
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      value={formData.email} onChange={handleInputChange}
                   />
                </div>
                <div>
                   <h3 className="text-lg font-medium text-gray-900 mb-4">Shipping Address</h3>
                   <div className="grid grid-cols-2 gap-4 mb-4">
                     <input type="text" name="firstName" placeholder="First Name" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
                     <input type="text" name="lastName" placeholder="Last Name" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
                   </div>
                   <input type="text" name="address" placeholder="Address" className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4" />
                   <div className="grid grid-cols-2 gap-4">
                     <input type="text" name="city" placeholder="City" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
                     <input type="text" name="zip" placeholder="ZIP Code" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
                   </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Payment</h3>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between cursor-pointer ring-1 ring-teal-500">
                     <span className="font-medium">Credit Card</span>
                     <div className="flex gap-2">
                        <div className="w-8 h-5 bg-gray-300 rounded"></div>
                        <div className="w-8 h-5 bg-gray-300 rounded"></div>
                     </div>
                  </div>
                  {/* Mock Card Input */}
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
                     <input type="text" placeholder="Card Number" className="w-full bg-white border border-gray-300 rounded px-3 py-2" />
                     <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="MM/YY" className="w-full bg-white border border-gray-300 rounded px-3 py-2" />
                        <input type="text" placeholder="CVC" className="w-full bg-white border border-gray-300 rounded px-3 py-2" />
                     </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
                </div>
                {shippingCost > 0 && <p className="text-xs text-gray-400">Add ${(75 - total).toFixed(2)} more for free shipping</p>}
                
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-teal-600">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {step === 'cart' && (
                <div className="mb-6">
                   <div className="flex gap-2">
                     <input 
                       type="text" 
                       placeholder="Promo Code" 
                       value={promoCode}
                       onChange={(e) => setPromoCode(e.target.value)}
                       className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm"
                     />
                     <button className="text-teal-600 font-medium text-sm hover:text-teal-800">Apply</button>
                   </div>
                </div>
              )}

              {step === 'cart' ? (
                <Button className="w-full py-4 text-lg shadow-lg shadow-teal-100" onClick={() => setStep('checkout')}>
                  Proceed to Checkout
                </Button>
              ) : (
                <Button className="w-full py-4 text-lg shadow-lg shadow-teal-100 flex items-center justify-center gap-2" onClick={() => alert('Order Placed Successfully! (Mock)')}>
                  <Lock size={18} /> Pay ${finalTotal.toFixed(2)}
                </Button>
              )}
              
              <div className="mt-6 text-center">
                 <p className="text-xs text-gray-400 flex items-center justify-center gap-2">
                   <Lock size={12} /> Secure 256-bit SSL Encrypted Payment
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;