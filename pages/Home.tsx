import React from 'react';
import { Link } from 'react-router-dom';
import { Button, ProductCard, SectionHeader } from '../components/UI';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { CheckCircle, Truck, ShieldCheck, Leaf, Star } from 'lucide-react';

interface HomeProps {
  addToCart: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ addToCart }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-beige min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-50">
          {/* Abstract background shape for visual interest */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-teal-50 transform skew-x-12 translate-x-20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-teal-200 bg-teal-50 text-teal-800 text-sm font-medium">
                <span className="flex h-2 w-2 rounded-full bg-teal-600 mr-2"></span>
                New Collection Available
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 leading-tight">
                Pure Wellness,<br />
                <span className="text-teal-600">Naturally Elevated</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Lab-tested herbal supplements formulated for your mind, body, and furry friends. Experience the power of organic healing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop">
                  <Button className="w-full sm:w-auto px-8 py-4 text-lg">Shop Now</Button>
                </Link>
                <Link to="/shop">
                  <Button variant="outline" className="w-full sm:w-auto px-8 py-4 text-lg bg-transparent border-gray-400">View Benefits</Button>
                </Link>
              </div>
              <div className="pt-8 flex items-center gap-6 text-sm text-gray-500 font-medium">
                <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-teal-600" /> Lab Tested</span>
                <span className="flex items-center gap-2"><Leaf size={16} className="text-teal-600" /> USDA Organic</span>
              </div>
            </div>
            <div className="hidden md:block relative h-[500px]">
              <img
                src="https://picsum.photos/id/40/800/1000"
                alt="Herbal Tincture"
                className="absolute right-0 top-0 w-4/5 h-full object-cover rounded-tl-[100px] rounded-br-[40px] shadow-2xl z-10"
              />
              <img
                src="https://picsum.photos/id/106/400/400"
                alt="Botanicals"
                className="absolute left-0 bottom-12 w-1/2 h-64 object-cover rounded-tr-[60px] rounded-bl-[40px] shadow-xl z-20 border-4 border-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Leaf, title: "100% Herbal", desc: "Sourced from organic farms." },
              { icon: ShieldCheck, title: "Lab Tested", desc: "Safety verified by 3rd parties." },
              { icon: Truck, title: "Fast Shipping", desc: "Free delivery on orders $75+." },
              { icon: CheckCircle, title: "Satisfaction", desc: "30-day money-back guarantee." },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gray-50 hover:bg-teal-50 transition-colors">
                <item.icon className="w-10 h-10 text-teal-600 mx-auto mb-4" />
                <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Best Sellers" subtitle="Our most loved formulations for daily wellness." centered />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/shop">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-teal-800 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-serif font-bold mb-12">Stories from our Community</h2>
          <div className="bg-teal-700/50 backdrop-blur-sm p-10 rounded-3xl">
            <div className="flex justify-center mb-6">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="#FCD34D" className="text-amber-300 w-6 h-6" />)}
            </div>
            <p className="text-2xl md:text-3xl font-serif italic mb-8 leading-relaxed">
              "EVOC LABS has completely transformed my daily routine. The Calm Drops are a lifesaver for my anxiety, and I love that I know exactly what's in them."
            </p>
            <div className="flex items-center justify-center gap-4">
              <img src="https://picsum.photos/id/64/100/100" alt="Sarah K" className="w-12 h-12 rounded-full border-2 border-teal-300" />
              <div className="text-left">
                <p className="font-bold">Sarah Jenkins</p>
                <p className="text-teal-200 text-sm">Verified Buyer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;