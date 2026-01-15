
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Truck } from 'lucide-react';
import { INITIAL_PRODUCTS, REVIEWS } from '../constants';
import { useCart } from '../context/CartContext';

const Home: React.FC = () => {
  const { addToCart } = useCart();
  const featured = INITIAL_PRODUCTS.filter(p => p.featured);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-75 scale-105"
            alt="Dessert Background"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium mb-6 animate-fade-in">
            ESTABLISHED 2024 • HANDMADE WITH LOVE
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold serif mb-6 drop-shadow-lg leading-tight">
            Indulge in <br/> <span className="text-pink-300 italic">Sweet Perfection</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience the finest artisan chocolates, slow-churned gelato, and gourmet pastries crafted by world-class pastry chefs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/shop" 
              className="px-8 py-4 bg-pink-500 text-white rounded-full font-bold text-lg hover:bg-pink-600 transition-all shadow-xl hover:scale-105 flex items-center gap-2"
            >
              Shop Our Menu <ArrowRight size={20} />
            </Link>
            <Link 
              to="/about" 
              className="px-8 py-4 bg-white text-amber-900 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto text-pink-500">
            <Star size={32} />
          </div>
          <h3 className="text-xl font-bold serif">Premium Ingredients</h3>
          <p className="text-gray-500 leading-relaxed">We source only the finest Madagascar vanilla, Belgian chocolate, and local organic dairy.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto text-amber-600">
            <Heart size={32} />
          </div>
          <h3 className="text-xl font-bold serif">Handcrafted Daily</h3>
          <p className="text-gray-500 leading-relaxed">Every dessert is made in small batches by our skilled artisans to ensure absolute freshness.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto text-blue-500">
            <Truck size={32} />
          </div>
          <h3 className="text-xl font-bold serif">Same-Day Delivery</h3>
          <p className="text-gray-500 leading-relaxed">Ordering for a party? Get your treats delivered within 4 hours in the metro area.</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-amber-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold serif text-amber-950 mb-4">Chef's Recommendations</h2>
              <p className="text-amber-800/70 max-w-xl">Each week our head patissier selects three items that represent the peak of seasonal flavor.</p>
            </div>
            <Link to="/shop" className="text-amber-900 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              View Entire Collection <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((product) => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-amber-100/50">
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4">
                    <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-pink-500 shadow-sm hover:bg-pink-500 hover:text-white transition-colors">
                      <Heart size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-pink-400 uppercase tracking-widest block mb-2">{product.category}</span>
                  <h3 className="text-2xl font-bold text-gray-900 serif mb-3">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-amber-900">${product.price.toFixed(2)}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="px-6 py-2.5 bg-amber-900 text-white rounded-xl font-bold hover:bg-amber-950 transition-colors"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold serif text-center mb-16">Sweet Words from Our Customers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm relative italic">
               <div className="flex items-center gap-4 mb-6">
                <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-full" />
                <div>
                  <h4 className="font-bold not-italic">{review.name}</h4>
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
