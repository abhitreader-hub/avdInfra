
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PORTFOLIO_PROJECTS } from '../constants';
import PageTransition from '../components/PageTransition';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', ...new Set(PORTFOLIO_PROJECTS.map(p => p.category))];

  const filteredProjects = activeFilter === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <PageTransition>
      <div className="bg-[#fdfcfb]">
        {/* Hero Banner */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
              className="w-full h-full object-cover"
              alt="Portfolio Hero"
            />
            <div className="absolute inset-0 bg-[#383471]/85"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center px-6"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-[1px] bg-[#c5a059] mx-auto mb-8"
            />
            <h1 className="text-5xl md:text-7xl font-light text-white serif mb-4">
              OUR PROJECTS IN <span className="italic text-[#c5a059]">MUMBAI</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto font-light mb-8">
              AVD Group is a real estates development company. Discover our landmark developments across the city.
            </p>
            <div className="flex items-center justify-center gap-3 text-white/70">
              <Link to="/" className="hover:text-[#c5a059] transition-colors duration-300 text-sm">home</Link>
              <span className="text-[#c5a059]">/</span>
              <span className="text-[#c5a059] text-sm">our portfolio</span>
            </div>
          </motion.div>
        </section>

        {/* Profile Section with Filters */}
        <section className="py-20 px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-16"
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60px" }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="h-1 bg-[#c5a059] mb-6 rounded-full"
              />
              <h2 className="text-4xl md:text-6xl font-light text-[#383471] serif">
                A <span className="italic">Profile</span>
              </h2>
            </motion.div>

            {/* Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-4 mb-16"
            >
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`px-6 py-3 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 border ${activeFilter === category
                      ? 'bg-[#383471] text-white border-[#383471]'
                      : 'bg-transparent text-slate-600 border-slate-200 hover:border-[#c5a059] hover:text-[#c5a059]'
                    }`}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* Projects Grid - Masonry Style */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    variants={itemVariants}
                    layout
                    className={`group cursor-pointer ${index % 3 === 0 ? 'md:row-span-2' : ''
                      }`}
                  >
                    <div className={`relative overflow-hidden rounded-2xl bg-slate-100 ${index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}>
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 1.5 }}
                      />

                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#383471]/90 via-[#383471]/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>

                      {/* Status Badge */}
                      <div className="absolute top-6 left-6">
                        <span className={`inline-block px-4 py-2 rounded-full text-[8px] font-bold tracking-[0.2em] uppercase ${project.status === 'Completed'
                            ? 'bg-green-500/90 text-white'
                            : project.status === 'Ongoing'
                              ? 'bg-[#c5a059] text-white'
                              : 'bg-white/90 text-slate-800'
                          }`}>
                          {project.status}
                        </span>
                      </div>

                      {/* Type Badge */}
                      <div className="absolute top-6 right-6">
                        <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-[8px] font-bold tracking-[0.15em] uppercase">
                          {project.type}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: index * 0.1 }}
                        >
                          <p className="text-[#c5a059] text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                            {project.location}
                          </p>
                          <h3 className="text-white text-2xl md:text-3xl font-light serif group-hover:italic transition-all duration-500">
                            {project.title}
                          </h3>
                          <p className="text-white/70 text-sm font-light mt-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 max-w-sm">
                            {project.description}
                          </p>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Featured Section - AVD AVADH */}
        <section className="py-24 px-6 md:px-10 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
          {/* Decorative Elements */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="absolute top-20 right-20 w-72 h-72 rounded-full border border-[#c5a059]/10"
          />

          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left - Promotional Content */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-[#c5a059] to-[#a8893d] p-12 md:p-16 rounded-3xl text-white relative overflow-hidden">
                  {/* Decorative Diamond Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white rotate-45"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 border border-white rotate-45"></div>
                  </div>

                  <div className="relative z-10">
                    <p className="text-white/80 italic serif text-2xl mb-4">Presents</p>
                    <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-6">AVD INFRA INDIA PVT LTD</p>

                    <div className="mb-8">
                      <span className="text-xs tracking-wider">AVD</span>
                      <h3 className="text-5xl md:text-6xl font-light serif italic leading-tight">avadh</h3>
                      <p className="text-[10px] font-bold tracking-[0.3em] uppercase mt-2">— BHIWANDI —</p>
                    </div>

                    <div className="space-y-4 text-white/90 font-light text-sm leading-relaxed mb-10">
                      <p>
                        AVD INFRA INDIA PVT LTD PRESENTS <strong>AVD AVADH</strong> A RESIDENTIAL BUILDING OF
                        1+2 BHK LUXURY APARTMENTS AT KAMATNAGAR, BHIWANDI.
                      </p>
                      <p>
                        FOLLOWING DESIGNS TO WHAT WE BELIEVE IN MOST, WE HAVE ADOPTED
                        A CUSTOMER ORIENTED APPROACH AND DESIGNED THIS PROJECT ACCORDING
                        TO OUR CUSTOMER SPECIFICATION.
                      </p>
                      <p>
                        AT AVD AVADH, WE OFFER YOU HOMES THAT
                        MATCH YOUR LIFESTYLE AND PERSONALITY.
                      </p>
                      <p className="text-[#383471]/80 font-medium">
                        DISCOVER A PROJECT DESIGNED AS PER YOUR DREAMS
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-[#383471] text-white px-10 py-4 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-[#2a284f] transition-colors duration-500"
                    >
                      DISCOVER AVADH
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* Right - Business Point Card */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="space-y-8"
              >
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                  <h4 className="text-3xl font-bold text-[#383471] serif mb-2">THE BUSINESS POINT</h4>
                  <p className="text-[#c5a059] text-sm font-medium mb-6">Andheri (West)</p>

                  <div className="aspect-[4/3] rounded-xl overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 1 }}
                      src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800"
                      alt="The Business Point"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="bg-[#383471] p-6 rounded-xl text-white text-center"
                  >
                    <h5 className="text-4xl font-light serif">6+</h5>
                    <p className="text-[9px] font-bold tracking-widest text-[#c5a059] uppercase mt-2">Projects</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="bg-white p-6 rounded-xl border border-slate-100 text-center shadow-sm"
                  >
                    <h5 className="text-4xl font-light serif text-[#383471]">500+</h5>
                    <p className="text-[9px] font-bold tracking-widest text-slate-400 uppercase mt-2">Happy Families</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 md:px-10 bg-[#383471] text-white relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.1 }}
            viewport={{ once: true }}
            className="absolute top-0 right-0 text-[30vw] serif font-light italic select-none pointer-events-none"
          >
            AVD
          </motion.div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-[1px] bg-[#c5a059] mx-auto mb-8"
            />

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-6xl font-light serif mb-8 leading-tight"
            >
              Interested in our <br /> <span className="italic">projects?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-white/70 text-lg mb-12 font-light"
            >
              Let us help you discover the perfect property that matches your aspirations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Link
                to="/contact"
                className="inline-block bg-[#c5a059] hover:bg-[#d4af6a] text-white px-12 py-5 rounded-full text-[10px] font-bold tracking-[0.3em] transition-all duration-500 uppercase"
              >
                Contact Us
              </Link>
              <Link
                to="/projects"
                className="inline-block border border-white/20 hover:border-[#c5a059] text-white px-12 py-5 rounded-full text-[10px] font-bold tracking-[0.3em] transition-all duration-500 uppercase group overflow-hidden relative"
              >
                <span className="relative z-10 group-hover:text-[#383471] transition-colors duration-500">View Projects</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Portfolio;
