
import React from 'react';
import { motion } from 'framer-motion';
import { TEAM } from '../constants';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <PageTransition>
      <div className="bg-[#fdfcfb]">
        {/* Hero Banner with Breadcrumb */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover"
              alt="About Us Hero"
            />
            <div className="absolute inset-0 bg-[#383471]/80"></div>
          </div>
          
          <div className="relative z-10 text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-5xl md:text-7xl font-light text-white serif mb-6">About Us</h1>
              <div className="flex items-center justify-center gap-3 text-white/70">
                <Link to="/" className="hover:text-[#c5a059] transition-colors duration-300 text-sm">home</Link>
                <span className="text-[#c5a059]">/</span>
                <span className="text-[#c5a059] text-sm">about us</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main About Section */}
        <section className="py-32 px-6 md:px-10 relative overflow-hidden">
          {/* Decorative Background */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.03 }}
            viewport={{ once: true }}
            className="absolute -top-20 -right-20 text-[40vw] serif font-light italic text-[#383471] select-none pointer-events-none leading-none"
          >
            A
          </motion.div>

          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "60px" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-1 bg-[#c5a059] mb-8 rounded-full"
                />
                
                <h2 className="text-4xl md:text-5xl font-light text-[#383471] serif leading-tight mb-4">
                  AVD Group is a real estates <br className="hidden md:block" />
                  <span className="italic">development company</span>
                </h2>
                
                <p className="text-2xl text-[#c5a059] font-light serif mb-10">
                  Headquartered in Mumbai.
                </p>

                <div className="space-y-6">
                  <p className="text-slate-600 text-lg leading-relaxed font-light">
                    It is focused on <span className="text-[#383471] font-medium">premium developments</span>, in the residential, office space, and retail verticals. AVD Group forte lies in developing innovative projects through its emphasis on contemporary architecture, strong project execution and quality construction.
                  </p>
                  
                  <p className="text-slate-600 text-lg leading-relaxed font-light">
                    It aims to build <span className="text-[#383471] font-medium">aspirational developments</span> for its customers with smart and distinctive designs, functional aesthetics and good quality finishes.
                  </p>
                  
                  <p className="text-slate-600 text-lg leading-relaxed font-light">
                    AVD Group seeks to create <span className="text-[#383471] font-medium">landmark projects</span> and evolve continuously by keeping itself abreast with changing global and national trends and staying current with new architectural practices and technological advances.
                  </p>
                </div>

                {/* Stats Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="mt-12 inline-block"
                >
                  <div className="bg-gradient-to-br from-[#383471] to-[#4a4591] p-10 rounded-2xl text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 flex items-center gap-8">
                      <div>
                        <h3 className="text-6xl md:text-7xl font-light serif">500+</h3>
                      </div>
                      <div className="border-l border-white/20 pl-8">
                        <p className="text-[#c5a059] font-bold tracking-widest text-xs uppercase">Happy</p>
                        <p className="text-white text-2xl font-light serif mt-1">Customers</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right - Images */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative"
              >
                {/* Main Image */}
                <motion.div
                  initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
                  whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-[#383471]/10"
                >
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.5 }}
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                    className="w-full h-full object-cover"
                    alt="Office interior"
                  />
                </motion.div>

                {/* Floating Accent Image */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="absolute -bottom-10 -left-10 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-white hidden md:block"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400" 
                    className="w-full h-full object-cover" 
                    alt="Luxury Home" 
                  />
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="absolute -top-8 -right-8 w-32 h-32 border-2 border-[#c5a059]/30 rounded-full hidden lg:block"
                />
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.7 }}
                  className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#383471]/20 rounded-full hidden lg:block"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Verticals Section */}
        <section className="py-24 px-6 md:px-10 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center mb-16"
            >
              <span className="text-[#c5a059] font-bold tracking-[0.4em] text-[10px] uppercase mb-4 block">What We Do</span>
              <h2 className="text-4xl md:text-6xl font-light text-[#383471] serif">
                Our <span className="italic">Verticals</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Residential",
                  description: "Premium homes designed for modern living with smart designs and quality finishes.",
                  icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
                  image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600"
                },
                {
                  title: "Office Space",
                  description: "Contemporary commercial spaces that inspire productivity and innovation.",
                  icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
                  image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
                },
                {
                  title: "Retail",
                  description: "Strategic retail developments that create vibrant commercial destinations.",
                  icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z",
                  image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600"
                }
              ].map((vertical, index) => (
                <motion.div
                  key={vertical.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100">
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.8 }}
                        src={vertical.image}
                        alt={vertical.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#383471]/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={vertical.icon}/>
                        </svg>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-light text-[#383471] serif mb-3 group-hover:text-[#c5a059] transition-colors duration-300">{vertical.title}</h3>
                      <p className="text-slate-500 font-light leading-relaxed">{vertical.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-32 px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center mb-20"
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "80px" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-[1px] bg-[#c5a059] mx-auto mb-8"
              />
              <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-6 block">The Visionaries</span>
              <h2 className="text-4xl md:text-6xl font-light text-[#383471] serif">
                Our <span className="italic">Leadership</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {TEAM.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  className="group"
                >
                  <div className="bg-white p-10 rounded-3xl border border-slate-100 text-center transition-all duration-500 hover:border-[#c5a059]/20 hover:shadow-xl">
                    <div className="w-40 h-40 mx-auto mb-8 overflow-hidden rounded-full ring-4 ring-slate-100 group-hover:ring-[#c5a059]/20 transition-all duration-500">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                    </div>
                    <h3 className="text-2xl font-light text-[#383471] serif mb-2">{member.name}</h3>
                    <p className="text-[#c5a059] text-[10px] font-bold tracking-[0.2em] uppercase mb-6">{member.role}</p>
                    <p className="text-slate-500 text-sm leading-relaxed font-light max-w-md mx-auto">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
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
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-6xl font-light serif mb-8 leading-tight"
            >
              Ready to find your <br /> <span className="italic">dream space?</span>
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
            >
              <Link to="/contact" className="inline-block border border-white/20 hover:border-[#c5a059] text-white px-16 py-6 rounded-full text-[10px] font-bold tracking-[0.4em] transition-all duration-700 uppercase group overflow-hidden relative">
                <span className="relative z-10 group-hover:text-[#383471] transition-colors duration-500">Contact Us Today</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16, 1, 0.3, 1]"></div>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default About;
