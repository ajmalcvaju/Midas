import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShoppingBag, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const categories = [
  { name: 'Sofa', icon: '🛋️', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80' },
  { name: 'Bed', icon: '🛏️', image: 'https://images.unsplash.com/photo-1505693419148-ad3b472b7f11?auto=format&fit=crop&q=80' },
  { name: 'Dining', icon: '🍽️', image: 'https://images.unsplash.com/photo-1617806118233-18e16737a79b?auto=format&fit=crop&q=80' },
  { name: 'Office', icon: '💼', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80' },
  { name: 'Decor', icon: '🕯️', image: 'https://images.unsplash.com/photo-1513519247388-19345420d4c4?auto=format&fit=crop&q=80' },
];

const Home = () => {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-texture">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3b1f1f]/80 to-[#3b1f1f]" />
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 2, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="text-[#c9a45c] tracking-[0.4em] uppercase text-sm mb-6 block font-medium">The Royal Decore</span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-[#f5f2eb] leading-tight mb-8">
              Transform Your Space <br />
              <span className="italic text-[#c9a45c]">into Royal Living</span>
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
              <Link to="/products" className="btn-primary flex items-center group">
                Explore Collection <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="btn-secondary flex items-center group">
                Contact Now <PhoneCall className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Element */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#c9a45c]/30"
        >
          <div className="w-px h-20 bg-gradient-to-b from-[#c9a45c] to-transparent" />
        </motion.div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-[#3b1f1f]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="space-y-4">
              <span className="text-[#c9a45c] tracking-widest uppercase text-xs">Premium Selection</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold">Featured Categories</h2>
            </div>
            <Link to="/products" className="text-[#c9a45c] uppercase tracking-widest text-xs font-bold border-b border-[#c9a45c] pb-1 hover:opacity-70 transition-opacity mt-6 md:mt-0">
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative h-80 overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 z-10" />
                <img src={category.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-4">
                  <span className="text-4xl mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">{category.icon}</span>
                  <h3 className="text-xl font-serif font-bold tracking-widest uppercase group-hover:text-[#c9a45c] transition-colors">{category.name}</h3>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#c9a45c] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-24 bg-[#4a2b2b]/30 relative overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              Crafted with <br />
              <span className="text-[#c9a45c] italic">Precision & Passion</span>
            </h2>
            <p className="text-[#f5f2eb]/70 text-lg leading-relaxed">
              Every piece of furniture at MIDAS is a testament to our commitment to quality. 
              We blend traditional craftsmanship with modern design to create pieces that 
              stand the test of time.
            </p>
            <ul className="space-y-4">
              {['Premium Teak Wood', 'Custom Handcrafted Designs', 'Lifetime Durability', 'Royal Finish'].map((item) => (
                <li key={item} className="flex items-center space-x-3 text-[#f5f2eb]/90">
                  <Star size={16} className="text-[#c9a45c]" fill="#c9a45c" />
                  <span className="tracking-wide">{item}</span>
                </li>
              ))}
            </ul>
            <button className="btn-primary">Learn Our Story</button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-[#c9a45c]/20 rounded-full animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 border border-[#c9a45c]/10 rounded-full animate-pulse delay-1000" />
            <div className="relative z-10 overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 border-[20px] border-[#3b1f1f]/50 pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#3b1f1f]">
        <div className="container mx-auto px-6 text-center">
          <span className="text-[#c9a45c] tracking-widest uppercase text-xs mb-4 block">Client Feedback</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16">What Our Royals Say</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="luxury-card text-left space-y-6"
              >
                <div className="flex text-[#c9a45c]">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="#c9a45c" />)}
                </div>
                <p className="italic text-[#f5f2eb]/80 leading-relaxed">
                  "The quality of the sofa we bought is exceptional. It has completely transformed our living room. Truly royal furniture!"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20" />
                  <div>
                    <h4 className="font-bold">Siddharth R.</h4>
                    <span className="text-xs opacity-50 uppercase">Architect</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-texture opacity-20" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#3b1f1f] mb-8">Ready to Design Your Dream Home?</h2>
          <p className="text-[#3b1f1f]/80 text-xl max-w-2xl mx-auto mb-12">
            Visit our showroom in Kozhikode or contact us for a personalized consultation.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
            <Link to="/contact" className="px-10 py-4 bg-[#3b1f1f] text-[#c9a45c] font-bold uppercase tracking-widest hover:bg-[#3b1f1f]/90 transition-all">
              Book Consultation
            </Link>
            <a href="tel:+918281775786" className="px-10 py-4 border-2 border-[#3b1f1f] text-[#3b1f1f] font-bold uppercase tracking-widest hover:bg-[#3b1f1f] hover:text-[#c9a45c] transition-all">
              Call Office
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
