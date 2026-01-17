
import React from 'react';
import { motion } from 'framer-motion';

const SocialFloat: React.FC = () => {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-[100] hidden xl:flex flex-col space-y-4">
      <motion.a 
        whileHover={{ x: 5 }}
        href="https://wa.me/1234567890" 
        className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-green-600 transition-colors"
      >
        <i className="fa-brands fa-whatsapp text-xl"></i>
      </motion.a>
      <motion.a 
        whileHover={{ x: 5 }}
        href="tel:+1234567890" 
        className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-blue-600 transition-colors"
      >
        <i className="fa-solid fa-phone text-lg"></i>
      </motion.a>
      <div className="w-[1px] h-20 bg-black/10 mx-auto"></div>
      <p className="[writing-mode:vertical-lr] text-[10px] font-bold tracking-[0.3em] text-slate-400 rotate-180">CONNECT WITH US</p>
    </div>
  );
};

export default SocialFloat;
