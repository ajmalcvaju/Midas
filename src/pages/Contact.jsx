import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, Smartphone, Building2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Contact = () => {
  const contacts = [
    { name: 'Moosa', phone: '9961752131', icon: <Smartphone className="text-gold" size={20} /> },
    { name: 'Rasheed', phone: '7907161893', icon: <Smartphone className="text-gold" size={20} /> },
    { name: 'Midlaj', phone: '8592933621', icon: <Smartphone className="text-gold" size={20} /> },
    { name: 'Office', phone: '8281775786', icon: <Building2 className="text-gold" size={20} /> },
  ];

  return (
    <PageTransition>
      <section className="py-24 bg-texture min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif font-bold">Get in Touch</h1>
            <p className="text-[#f5f2eb]/60 max-w-2xl mx-auto italic">Experience the royalty in person. Visit our showroom or connect with our experts.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info & Real Data */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {contacts.map((contact, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="luxury-card flex items-center space-x-4 p-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                      {contact.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-gold">{contact.name}</h4>
                      <p className="text-sm opacity-70 tracking-widest">+91 {contact.phone}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif font-bold mb-2">Our Showroom</h4>
                    <p className="text-[#f5f2eb]/70 leading-relaxed text-lg">
                      Kuttikkaattoor 6/2, <br />
                      Kozhikode, Kerala
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif font-bold mb-2">Opening Hours</h4>
                    <p className="text-[#f5f2eb]/70 leading-relaxed text-lg">
                      Monday - Saturday: 10:00 AM - 8:00 PM <br />
                      Sunday: 2:00 PM - 7:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <a 
                  href="https://wa.me/919961752131" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center justify-center space-x-2 group"
                >
                  <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a 
                  href="mailto:info@midasdecor.com"
                  className="btn-secondary flex items-center justify-center space-x-2 group"
                >
                  <Mail size={20} className="group-hover:-translate-y-1 transition-transform" />
                  <span>Send an Email</span>
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="luxury-card p-12 bg-[#4a2b2b]/40"
            >
              <h3 className="text-3xl font-serif font-bold mb-8 text-center">Enquire Now</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-[#3b1f1f] border border-gold/20 p-4 focus:outline-none focus:border-gold transition-colors text-[#f5f2eb]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 0000000000" 
                      className="w-full bg-[#3b1f1f] border border-gold/20 p-4 focus:outline-none focus:border-gold transition-colors text-[#f5f2eb]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold font-bold">Subject</label>
                  <select className="w-full bg-[#3b1f1f] border border-gold/20 p-4 focus:outline-none focus:border-gold transition-colors text-[#f5f2eb] appearance-none cursor-pointer">
                    <option>Product Inquiry</option>
                    <option>Custom Furniture Request</option>
                    <option>Interior Design Consultation</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold font-bold">Your Message</label>
                  <textarea 
                    rows="4" 
                    placeholder="How can we help you today?" 
                    className="w-full bg-[#3b1f1f] border border-gold/20 p-4 focus:outline-none focus:border-gold transition-colors text-[#f5f2eb] resize-none"
                  ></textarea>
                </div>

                <button className="btn-primary w-full flex items-center justify-center space-x-2 py-4">
                  <span>Send Inquiry</span>
                  <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 h-[500px] w-full relative overflow-hidden luxury-card p-0"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.872851864125!2d75.87788477583686!3d11.270419388910418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6593f69555555%3A0x6a166164e6f4770e!2sKuttikkattoor%2C%20Kerala!5e0!3m2!1sen!2sin!4v1711234567890!5m2!1sen!2sin" 
              className="w-full h-full grayscale opacity-70 contrast-125"
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-[20px] border-[#3b1f1f]/50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#3b1f1f] p-6 border border-gold shadow-2xl text-center hidden md:block">
              <h4 className="text-xl font-serif font-bold text-gold mb-2">MIDAS – THE ROYAL DECORE</h4>
              <p className="text-xs uppercase tracking-widest text-[#f5f2eb]/60">Visit us in Kozhikode</p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
