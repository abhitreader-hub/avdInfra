
import React from 'react';
import { motion } from 'framer-motion';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  index: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 1.2, 
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], 
        delay: index * 0.15 
      }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-slate-50 mb-8">
        <motion.div
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <motion.img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover grayscale transition-all duration-[2s] group-hover:grayscale-0 group-hover:scale-105"
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        {property.status && (
          <div className="absolute top-8 left-8 bg-white/90 backdrop-blur px-5 py-2 rounded-full z-10 shadow-sm">
             <span className="text-[8px] font-black tracking-[0.2em] text-slate-900 uppercase">{property.status}</span>
          </div>
        )}

        <div className="absolute bottom-8 left-8 right-8 text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
           <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1">Preview Estate</p>
           <div className="w-8 h-[1px] bg-white/50"></div>
        </div>
      </div>
      
      <div className="px-1">
        <div className="flex justify-between items-baseline mb-3">
          <h3 className="text-3xl font-light text-slate-900 serif group-hover:italic transition-all duration-500">
            {property.title}
          </h3>
        </div>
        
        <div className="flex items-center space-x-4 mb-6">
          <p className="text-[9px] font-bold tracking-[0.3em] text-[#b3914d] uppercase">{property.location}</p>
          <div className="w-4 h-[1px] bg-black/10"></div>
          <span className="text-[10px] font-medium text-slate-400">{property.price}</span>
        </div>
        
        <div className="grid grid-cols-3 border-t border-black/5 pt-6 group-hover:border-black/20 transition-colors duration-500">
           <div className="border-r border-black/5 pr-4">
              <p className="text-[13px] font-light text-slate-900 mb-1">{property.beds}</p>
              <p className="text-[7px] tracking-[0.2em] text-slate-400 font-bold uppercase">Beds</p>
           </div>
           <div className="border-r border-black/5 px-4 text-center">
              <p className="text-[13px] font-light text-slate-900 mb-1">{property.baths}</p>
              <p className="text-[7px] tracking-[0.2em] text-slate-400 font-bold uppercase">Baths</p>
           </div>
           <div className="pl-4 text-right">
              <p className="text-[13px] font-light text-slate-900 mb-1">{property.sqft.toLocaleString()}</p>
              <p className="text-[7px] tracking-[0.2em] text-slate-400 font-bold uppercase">Sq.Ft</p>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
