
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="space-y-24 py-20">
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-100 rounded-full -z-10 blur-3xl opacity-60"></div>
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-amber-100 rounded-full -z-10 blur-3xl opacity-60"></div>
          <img 
            src="https://images.unsplash.com/photo-1556216790-25838500259f?auto=format&fit=crop&q=80&w=1000" 
            alt="Chef at work" 
            className="rounded-3xl shadow-2xl relative z-10"
          />
        </div>
        <div className="space-y-8">
          <span className="text-pink-500 font-bold tracking-[0.2em] uppercase text-sm">Our Legacy</span>
          <h1 className="text-5xl font-bold serif leading-tight">Born from a passion <br/> for the <span className="italic text-pink-400">Sweet Life</span></h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Founded in 2024 by childhood friends Emma and Julian, Velvet & Vanilla started as a small weekend stall in a local market. Their mission was simple: to bring the sophistication of Parisian patisseries to their hometown.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Every ingredient we use is chosen with ethical sourcing in mind. From the organic milk provided by local family farms to our fair-trade single-origin cocoa from Ecuador, quality is never compromised.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-6">
            <div>
              <div className="text-3xl font-bold text-pink-500 serif">12k+</div>
              <p className="text-sm text-gray-500">Satisfied Customers</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-900 serif">100%</div>
              <p className="text-sm text-gray-500">Natural Ingredients</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl font-bold serif">The "Vanilla" Promise</h2>
          <div className="w-24 h-1 bg-pink-300 mx-auto"></div>
          <p className="text-xl text-gray-600 italic leading-relaxed">
            "We believe that a dessert should be more than just food—it should be a moment of pause, a celebration of flavor, and a memory shared with those you love."
          </p>
          <p className="text-gray-900 font-bold serif">— Emma Richardson, Head Chef</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <img src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=800" className="rounded-2xl h-80 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
        <img src="https://images.unsplash.com/photo-1620921515108-6599824b26fa?auto=format&fit=crop&q=80&w=800" className="rounded-2xl h-80 w-full object-cover translate-y-6" />
        <img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800" className="rounded-2xl h-80 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
      </section>
    </div>
  );
};

export default About;
