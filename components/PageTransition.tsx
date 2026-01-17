
import React from 'react';
import { motion } from 'framer-motion';

const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ 
        duration: 0.6, 
        // Explicitly casting cubic-bezier array to BezierDefinition tuple [number, number, number, number]
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number] // Custom quintic-style easing for smoothness
      }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
