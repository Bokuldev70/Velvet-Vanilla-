
import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Sparkles, Loader2 } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../constants';
import { Category, Product } from '../types';
import { useCart } from '../context/CartContext';
import { getFlavorRecommendation } from '../services/geminiService';

const Shop: React.FC = () => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  
  // AI Rec State
  const [mood, setMood] = useState('');
  const [occasion, setOccasion] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{recommendation: string, reasoning: string, suggestedCategory: string} | null>(null);

  const categories: (Category | 'All')[] = ['All', 'Desserts', 'Ice Cream', 'Chocolate', 'Gift Boxes'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAiRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood || !occasion) return;
    
    setAiLoading(true);
    setRecommendation(null);
    const result = await getFlavorRecommendation(mood, occasion);
    setRecommendation(result);
    setAiLoading(false);
    
    if (result?.suggestedCategory) {
      const cat = result.suggestedCategory as Category;
      if (categories.includes(cat)) {
        setSelectedCategory(cat);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold serif mb-2">The Sweet Boutique</h1>
          <p className="text-gray-500">Discover our artisanal collection of hand-crafted delights.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-200 focus:border-pink-400 outline-none w-full"
            />
          </div>
          <div className="flex bg-gray-100 p-1 rounded-xl overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                    ? 'bg-white text-pink-500 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Main Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col h-full">
                <img src={product.image} alt={product.name} className="h-64 w-full object-cover" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg serif">{product.name}</h3>
                    <span className="text-lg font-bold text-amber-900">${product.price.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-6 flex-1">{product.description}</p>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full py-3 bg-pink-50 text-pink-600 rounded-xl font-bold hover:bg-pink-100 transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500">No products found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Sidebar / AI Feature */}
        <aside className="space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-pink-100 shadow-sm bg-gradient-to-br from-pink-50/50 to-white">
            <div className="flex items-center gap-2 text-pink-500 mb-4">
              <Sparkles size={20} />
              <h3 className="font-bold serif text-lg">AI Flavor Matcher</h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">Can't decide? Let our AI patissier recommend the perfect treat for your current vibe.</p>
            
            <form onSubmit={handleAiRecommendation} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">How's your mood?</label>
                <input 
                  type="text" 
                  placeholder="e.g. Cozy, Adventurous" 
                  className="w-full px-4 py-2 rounded-xl border border-pink-100 focus:border-pink-300 outline-none text-sm bg-white"
                  value={mood}
                  onChange={e => setMood(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">What's the occasion?</label>
                <input 
                  type="text" 
                  placeholder="e.g. Date night, Solo treat" 
                  className="w-full px-4 py-2 rounded-xl border border-pink-100 focus:border-pink-300 outline-none text-sm bg-white"
                  value={occasion}
                  onChange={e => setOccasion(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                disabled={aiLoading}
                className="w-full py-3 bg-pink-500 text-white rounded-xl font-bold text-sm shadow-md hover:bg-pink-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {aiLoading ? <Loader2 className="animate-spin" size={18} /> : 'Get Recommendation'}
              </button>
            </form>

            {recommendation && (
              <div className="mt-8 p-4 bg-white rounded-2xl border border-pink-100 animate-fade-in">
                <h4 className="font-bold text-pink-600 mb-1">{recommendation.recommendation}</h4>
                <p className="text-xs text-gray-600 leading-relaxed italic">"{recommendation.reasoning}"</p>
                <div className="mt-3 text-[10px] font-bold text-gray-400 uppercase">Suggested Category: {recommendation.suggestedCategory}</div>
              </div>
            )}
          </div>

          <div className="bg-amber-900 text-white p-8 rounded-3xl">
            <h3 className="font-bold serif text-xl mb-4">Special Offer</h3>
            <p className="text-amber-100 text-sm mb-6 leading-relaxed">Join our mailing list and get 15% off your first gift box purchase!</p>
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full px-4 py-2 rounded-xl bg-amber-800 border-none placeholder:text-amber-300/50 text-white text-sm outline-none mb-4"
            />
            <button className="w-full py-2 bg-amber-100 text-amber-950 rounded-xl font-bold text-sm">Join the Club</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Shop;
