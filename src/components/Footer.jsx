import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#3b1f1f] border-t border-[#c9a45c]/20 py-16 text-[#f5f2eb]">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="col-span-1 md:col-span-1 space-y-6">
          <Link to="/" className="inline-block">
            <h2 className="text-3xl font-serif font-bold text-[#c9a45c]">MIDAS</h2>
            <span className="text-[10px] tracking-[0.3em] uppercase opacity-60">The Royal Decore</span>
          </Link>
          <p className="text-sm opacity-70 leading-relaxed font-sans">
            Transforming spaces into royal living with premium furniture and decor. 
            Luxury showroom in Kozhikode, bringing elegance to your doorstep.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-[#c9a45c]/30 flex items-center justify-center hover:bg-[#c9a45c] hover:text-[#3b1f1f] transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[#c9a45c]/30 flex items-center justify-center hover:bg-[#c9a45c] hover:text-[#3b1f1f] transition-all duration-300">
              <Facebook size={18} />
            </a>
            <a href="https://wa.me/919961752131" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#c9a45c]/30 flex items-center justify-center hover:bg-[#c9a45c] hover:text-[#3b1f1f] transition-all duration-300">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-[#c9a45c] uppercase tracking-widest text-sm font-bold">Quick Links</h4>
          <ul className="space-y-4 text-sm opacity-80">
            <li><Link to="/" className="hover:text-[#c9a45c] transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-[#c9a45c] transition-colors">About Us</Link></li>
            <li><Link to="/products" className="hover:text-[#c9a45c] transition-colors">Products</Link></li>
            <li><Link to="/gallery" className="hover:text-[#c9a45c] transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-[#c9a45c] transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-[#c9a45c] uppercase tracking-widest text-sm font-bold">Contact Info</h4>
          <ul className="space-y-4 text-sm opacity-80">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-[#c9a45c] mt-1 flex-shrink-0" />
              <span>Kuttikkaattoor 6/2, Kozhikode</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-[#c9a45c] flex-shrink-0" />
              <span>Moosa: +91 9961752131</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-[#c9a45c] flex-shrink-0" />
              <span>Rasheed: +91 7907161893</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-[#c9a45c] flex-shrink-0" />
              <span>Office: +91 8281775786</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="text-[#c9a45c] uppercase tracking-widest text-sm font-bold">Newsletter</h4>
          <p className="text-sm opacity-70">Subscribe to receive updates on our latest collections.</p>
          <div className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="bg-transparent border border-[#c9a45c]/30 p-3 text-sm focus:outline-none focus:border-[#c9a45c] transition-colors"
            />
            <button className="btn-primary w-full text-sm py-3">SUBSCRIBE</button>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-[#c9a45c]/10 text-center text-xs opacity-50 tracking-widest uppercase">
        © 2024 MIDAS – THE ROYAL DECORE. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
