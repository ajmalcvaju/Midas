import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, ChevronDown, ShoppingCart, Eye, X, Star } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const products = [
  { id: 1, name: 'Royal Velvet Sofa', price: 85000, category: 'Sofas', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80', rating: 5, description: 'Experience royal comfort with our handcrafted velvet sofa, featuring gold-plated legs and premium cushioning.' },
  { id: 2, name: 'Majestic King Bed', price: 125000, category: 'Beds', image: 'https://images.unsplash.com/photo-1505693419148-ad3b472b7f11?auto=format&fit=crop&q=80', rating: 4.8, description: 'A bed fit for royalty. Crafted from solid teak wood with intricate carvings and premium upholstery.' },
  { id: 3, name: 'Imperial Dining Set', price: 95000, category: 'Dining Tables', image: 'https://images.unsplash.com/photo-1617806118233-18e16737a79b?auto=format&fit=crop&q=80', rating: 4.9, description: 'Gather around our imperial dining table, featuring a marble top and ergonomic chairs for the perfect family dinner.' },
  { id: 4, name: 'Executive Office Desk', price: 45000, category: 'Office Furniture', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80', rating: 4.7, description: 'Command your workspace with our executive desk, blending modern aesthetics with functional design.' },
  { id: 5, name: 'Golden Sun Mirror', price: 12000, category: 'Home Decor', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80', rating: 5, description: 'Add a touch of gold to your walls with our sun-inspired mirror, meticulously crafted for the perfect reflection.' },
  { id: 6, name: 'Chesterfield Classic Sofa', price: 78000, category: 'Sofas', image: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&q=80', rating: 4.6, description: 'The timeless Chesterfield design, now with a modern twist for the contemporary home.' },
  { id: 7, name: 'Victorian Nightstand', price: 15000, category: 'Beds', image: 'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&q=80', rating: 4.5, description: 'Perfectly sized for your bedside, featuring antique gold handles and a smooth lacquer finish.' },
  { id: 8, name: 'Minimalist Coffee Table', price: 22000, category: 'Home Decor', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80', rating: 4.4, description: 'A sleek and modern coffee table that adds a touch of sophistication to any living room.' },
];

const categories = ['All', 'Sofas', 'Beds', 'Dining Tables', 'Office Furniture', 'Home Decor'];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Featured');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === 'Price: Low to High') return a.price - b.price;
        if (sortBy === 'Price: High to Low') return b.price - a.price;
        return 0;
      });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <PageTransition>
      <section className="py-24 bg-texture min-h-screen">
        <div className="container mx-auto px-6">
          <div className="mb-16 space-y-8 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-serif font-bold">Our Collection</h1>
            <p className="text-[#f5f2eb]/60 max-w-2xl">Browse our curated selection of royal furniture and decor, designed to elevate your living space.</p>
          </div>

          {/* Filters and Sorting */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 text-xs uppercase tracking-widest font-bold transition-all border ${selectedCategory === cat ? 'bg-[#c9a45c] text-[#3b1f1f] border-[#c9a45c]' : 'text-[#f5f2eb]/60 border-[#c9a45c]/20 hover:border-[#c9a45c]'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
              <div className="relative w-full md:w-64 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c9a45c]/40 group-focus-within:text-[#c9a45c]" size={18} />
                <input
                  type="text"
                  placeholder="Search Products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#4a2b2b]/30 border border-[#c9a45c]/20 pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-[#c9a45c] transition-all"
                />
              </div>

              <div className="relative w-full md:w-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-[#4a2b2b]/30 border border-[#c9a45c]/20 px-6 py-3 text-sm focus:outline-none focus:border-[#c9a45c] appearance-none pr-12 cursor-pointer"
                >
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c9a45c]/40 pointer-events-none" size={18} />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="luxury-card group p-0 overflow-hidden relative"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img src={product.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="w-12 h-12 bg-white text-[#3b1f1f] rounded-full flex items-center justify-center hover:bg-[#c9a45c] transition-colors"
                      >
                        <Eye size={20} />
                      </button>
                      <button className="w-12 h-12 bg-white text-[#3b1f1f] rounded-full flex items-center justify-center hover:bg-[#c9a45c] transition-colors">
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                    <div className="absolute top-4 left-4 bg-[#c9a45c] text-[#3b1f1f] text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-6 space-y-2 text-center">
                    <h3 className="text-xl font-serif font-bold group-hover:text-[#c9a45c] transition-colors">{product.name}</h3>
                    <p className="text-[#c9a45c] font-bold text-lg">₹ {product.price.toLocaleString()}</p>
                    <div className="flex justify-center text-[#c9a45c]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "#c9a45c" : "transparent"} className="opacity-70" />
                      ))}
                    </div>
                  </div>
                  {/* Hover Border Glow */}
                  <div className="absolute inset-0 border border-[#c9a45c]/0 group-hover:border-[#c9a45c]/50 transition-all pointer-events-none" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <p className="text-[#f5f2eb]/40 text-xl font-serif italic">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#3b1f1f] border border-[#c9a45c]/30 w-full max-w-5xl h-auto md:h-[600px] overflow-hidden relative z-10 flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-20 text-[#f5f2eb]/60 hover:text-gold"
              >
                <X size={32} />
              </button>
              
              <div className="md:w-1/2 h-80 md:h-full">
                <img src={selectedProduct.image} className="w-full h-full object-cover" />
              </div>
              
              <div className="md:w-1/2 p-12 flex flex-col justify-center space-y-8">
                <div>
                  <span className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 block">{selectedProduct.category}</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">{selectedProduct.name}</h2>
                  <p className="text-2xl text-gold font-bold">₹ {selectedProduct.price.toLocaleString()}</p>
                </div>
                
                <p className="text-[#f5f2eb]/70 leading-relaxed text-lg">
                  {selectedProduct.description}
                </p>
                
                <div className="space-y-4 pt-8">
                  <div className="flex items-center space-x-4">
                    <div className="flex text-[#c9a45c]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={20} fill={i < Math.floor(selectedProduct.rating) ? "#c9a45c" : "transparent"} />
                      ))}
                    </div>
                    <span className="text-xs opacity-50 uppercase tracking-widest">(12 Customer Reviews)</span>
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-4 pt-6">
                    <button className="btn-primary flex-1 flex items-center justify-center">
                      <ShoppingCart className="mr-2" size={20} /> Add to Cart
                    </button>
                    <button className="btn-secondary flex-1">Order on WhatsApp</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default Products;
