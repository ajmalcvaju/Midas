import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const images = [
  { id: 1, src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80', title: 'Royal Living Room', category: 'Interiors' },
  { id: 2, src: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80', title: 'Classic Dining Setup', category: 'Interiors' },
  { id: 3, src: 'https://images.unsplash.com/photo-1505693419148-ad3b472b7f11?auto=format&fit=crop&q=80', title: 'Master Bedroom', category: 'Beds' },
  { id: 4, src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80', title: 'Velvet Sofa Design', category: 'Sofas' },
  { id: 5, src: 'https://images.unsplash.com/photo-1617806118233-18e16737a79b?auto=format&fit=crop&q=80', title: 'Imperial Dining', category: 'Dining' },
  { id: 6, src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80', title: 'Executive Workspace', category: 'Office' },
  { id: 7, src: 'https://images.unsplash.com/photo-1513519247388-19345420d4c4?auto=format&fit=crop&q=80', title: 'Minimalist Decor', category: 'Decor' },
  { id: 8, src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80', title: 'Antique Mirror', category: 'Decor' },
  { id: 9, src: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&q=80', title: 'Chesterfield Sofa', category: 'Sofas' },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleNext = (e) => {
    e.stopPropagation();
    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
  };

  return (
    <PageTransition>
      <section className="py-24 bg-texture">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif font-bold">The Royal Gallery</h1>
            <p className="text-[#f5f2eb]/60 max-w-2xl mx-auto">Step into the world of luxury. A showcase of our finest interior designs and furniture collections.</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden cursor-pointer break-inside-avoid"
                onClick={() => setSelectedImage(image)}
              >
                <img src={image.src} className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                  <ZoomIn className="text-gold mb-4" size={32} />
                  <h3 className="text-xl font-serif font-bold text-white mb-2">{image.title}</h3>
                  <span className="text-xs uppercase tracking-widest text-gold font-bold">{image.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Preview */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />
            
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 z-[110] text-[#f5f2eb]/60 hover:text-gold transition-colors"
            >
              <X size={40} />
            </button>

            <button 
              onClick={handlePrev}
              className="absolute left-8 top-1/2 -translate-y-1/2 z-[110] w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#c9a45c] hover:text-[#3b1f1f] transition-all"
            >
              <ChevronLeft size={32} />
            </button>

            <button 
              onClick={handleNext}
              className="absolute right-8 top-1/2 -translate-y-1/2 z-[110] w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#c9a45c] hover:text-[#3b1f1f] transition-all"
            >
              <ChevronRight size={32} />
            </button>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative z-[105] max-w-6xl w-full h-auto md:h-[80vh] flex flex-col items-center"
            >
              <img src={selectedImage.src} className="w-full h-full object-contain" />
              <div className="text-center mt-6 space-y-2">
                <h3 className="text-2xl font-serif font-bold text-white">{selectedImage.title}</h3>
                <p className="text-gold uppercase tracking-[0.2em] text-sm font-bold">{selectedImage.category}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default Gallery;
