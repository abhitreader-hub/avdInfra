
import React from 'react';
import { motion } from 'framer-motion';
import { PROPERTIES } from '../constants';
import PropertyCard from '../components/PropertyCard';
import PageTransition from '../components/PageTransition';

const Projects: React.FC = () => {
  const projects = PROPERTIES.filter(p => p.category === 'Project');

  return (
    <PageTransition>
      <div className="pt-48 pb-32 px-10 bg-[#fafafa]">
        <div className="max-w-[1600px] mx-auto">
          <motion.header 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-32 text-center"
          >
            <span className="text-[#c5a059] font-black tracking-[0.5em] uppercase text-[10px] mb-6 block">Evolution</span>
            <h1 className="text-7xl font-bold text-slate-900 serif mb-8">Ongoing <span className="italic font-normal">Narratives.</span></h1>
            <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed font-medium">
              A curated look into the future architectural landmarks currently in development under the Nexus banner.
            </p>
          </motion.header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-24">
            {projects.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
