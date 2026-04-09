import React from 'react';
import { motion } from 'framer-motion';
import { History, Award, Users, Heart } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const About = () => {
  const stats = [
    { label: 'Years of Experience', value: '15+', icon: <History className="w-8 h-8 text-[#c9a45c]" /> },
    { label: 'Happy Customers', value: '2000+', icon: <Users className="w-8 h-8 text-[#c9a45c]" /> },
    { label: 'Awarded Designs', value: '50+', icon: <Award className="w-8 h-8 text-[#c9a45c]" /> },
    { label: 'Custom Projects', value: '1200+', icon: <Heart className="w-8 h-8 text-[#c9a45c]" /> },
  ];

  const timeline = [
    { year: '2010', event: 'Founded MIDAS – THE ROYAL DECORE in Kozhikode.' },
    { year: '2015', event: 'Expanded our showroom and added a premium decor line.' },
    { year: '2018', event: 'Awarded "Best Luxury Furniture Brand" in Kerala.' },
    { year: '2024', event: 'Launched our global collection and online presence.' },
  ];

  return (
    <PageTransition>
      {/* Brand Story */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 border-2 border-[#c9a45c]/20 z-0" />
              <img 
                src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80" 
                className="w-full h-[600px] object-cover relative z-10"
              />
              <div className="absolute -bottom-10 -right-10 bg-[#c9a45c] p-12 hidden md:block z-20">
                <h3 className="text-4xl font-serif font-bold text-[#3b1f1f]">15</h3>
                <p className="text-[#3b1f1f]/70 uppercase tracking-widest text-xs font-bold">Years of <br /> Excellence</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <span className="text-[#c9a45c] tracking-widest uppercase text-xs font-bold">The Royal Journey</span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold">Our Story</h1>
              <p className="text-[#f5f2eb]/70 text-lg leading-relaxed">
                MIDAS – THE ROYAL DECORE was born from a vision to bring royal elegance to every home in Kozhikode. 
                What started as a small boutique showroom has grown into a premier destination for luxury furniture 
                and bespoke interior decor.
              </p>
              <p className="text-[#f5f2eb]/70 text-lg leading-relaxed">
                Our philosophy is simple: furniture should not only be functional but also a piece of art that 
                reflects your personality and style. We source the finest materials and collaborate with master 
                craftsmen to ensure every piece is a masterpiece.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                {stats.map((stat, i) => (
                  <div key={i} className="space-y-2">
                    {stat.icon}
                    <h4 className="text-3xl font-serif font-bold">{stat.value}</h4>
                    <p className="text-xs uppercase tracking-widest opacity-50">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-[#4a2b2b]/30">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="luxury-card space-y-6"
          >
            <h3 className="text-3xl font-serif font-bold text-[#c9a45c]">Our Vision</h3>
            <p className="text-[#f5f2eb]/70 leading-relaxed text-lg">
              To be the global benchmark for luxury living, transforming every space into a royal 
              sanctuary where comfort meets unparalleled elegance.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="luxury-card space-y-6"
          >
            <h3 className="text-3xl font-serif font-bold text-[#c9a45c]">Our Mission</h3>
            <p className="text-[#f5f2eb]/70 leading-relaxed text-lg">
              To provide bespoke, handcrafted furniture and decor solutions that exceed our clients' 
              expectations through innovation, quality, and exceptional service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-20">The Evolution</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-12 relative"
              >
                <div className="w-24 h-24 rounded-full bg-gold/10 border border-gold flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-serif font-bold text-gold">{item.year}</span>
                </div>
                <div className="text-center md:text-left pt-4">
                  <p className="text-xl text-[#f5f2eb]/80 font-sans">{item.event}</p>
                </div>
                {index !== timeline.length - 1 && (
                  <div className="absolute top-24 left-12 w-px h-12 bg-gold/20 hidden md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Leadership Section */}
      <section className="py-24 bg-[#3b1f1f]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16">The Visionaries</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: 'Moosa', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80' },
              { name: 'Rasheed', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80' },
              { name: 'Midlaj', role: 'Production Manager', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80' },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden mb-6">
                  <img src={member.img} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-gold">{member.name}</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
