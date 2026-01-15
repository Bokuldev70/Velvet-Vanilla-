
import React, { useState } from 'react';
import { Mail, MapPin, Phone, Instagram, Facebook, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20 space-y-4">
        <h1 className="text-5xl font-bold serif">Let's Talk Sweets</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Have a question about a custom order, catering, or just want to say hi? We'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Contact Form */}
        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-xl">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20">
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center">
                <Mail size={40} />
              </div>
              <h2 className="text-2xl font-bold serif">Message Sent!</h2>
              <p className="text-gray-500">We'll get back to you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="text-pink-500 font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">First Name</label>
                  <input required type="text" className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-pink-300 outline-none transition-all" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Last Name</label>
                  <input required type="text" className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-pink-300 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Email Address</label>
                <input required type="email" className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-pink-300 outline-none transition-all" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">What are you looking for?</label>
                <select className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-pink-300 outline-none transition-all appearance-none">
                  <option>General Inquiry</option>
                  <option>Custom Cakes / Events</option>
                  <option>Catering Packages</option>
                  <option>Wholesale Opportunities</option>
                  <option>Order Support</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Your Message</label>
                <textarea required rows={5} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-pink-300 outline-none transition-all resize-none"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-amber-900 text-white rounded-xl font-bold shadow-lg hover:bg-amber-950 transition-all hover:scale-[1.02]">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info & Map */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <h3 className="text-lg font-bold serif">The Studio</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                124 Artisan Avenue<br/>
                Pastry District, NY 10012
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-bold serif">Opening Hours</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Mon - Sat: 9am - 8pm<br/>
                Sunday: 10am - 6pm
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
                <Phone size={24} />
              </div>
              <h3 className="text-lg font-bold serif">Get in Touch</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Hello@velvetvanilla.com<br/>
                +1 (555) 012-3456
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center">
                <Instagram size={24} />
              </div>
              <h3 className="text-lg font-bold serif">Socialize</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </div>

          <div className="h-80 w-full bg-gray-200 rounded-3xl overflow-hidden relative shadow-inner border border-gray-100">
             <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" alt="Map Placeholder" className="w-full h-full object-cover grayscale opacity-50" />
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 text-center animate-bounce">
                  <MapPin className="text-pink-500 mx-auto mb-1" />
                  <span className="text-xs font-bold uppercase tracking-widest">Find us here</span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
