import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-[#3b1f1f] flex flex-col items-center justify-center"
    >
      <div className="relative">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-serif font-bold text-[#c9a45c] mb-4"
        >
          MIDAS
        </motion.div>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
          className="h-0.5 bg-[#c9a45c] absolute -bottom-2 left-0"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-[#f5f2eb]/70 mt-6 text-center"
        >
          The Royal Decore
        </motion.div>
      </div>

      <motion.div
        animate={{ 
          opacity: [0.3, 1, 0.3],
          scale: [0.95, 1, 0.95]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 text-[10px] tracking-widest uppercase opacity-40"
      >
        Elegance Loading...
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
