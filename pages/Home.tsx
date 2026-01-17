
import React, { useEffect, useRef } from 'react';
import { motion, Variants, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROPERTIES } from '../constants';
import PropertyCard from '../components/PropertyCard';
import PageTransition from '../components/PageTransition';

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const springValue = useSpring(0, { stiffness: 20, damping: 15 });
  const displayValue = useTransform(springValue, (current) => Math.floor(current).toLocaleString() + suffix);

  useEffect(() => {
    if (isInView) springValue.set(value);
  }, [isInView, value, springValue]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
};

const Home: React.FC = () => {
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 800], [1, 1.2]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const heroTextY = useTransform(scrollY, [0, 600], [0, 100]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const maskReveal: Variants = {
    hidden: { y: "100%" },
    visible: { 
      y: 0, 
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <PageTransition>
      <div className="bg-[#fdfcfb] overflow-hidden">
        {/* Cinematic Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <motion.div 
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="absolute inset-0"
          >
            <img 
              src="hero.png" 
              className="w-full h-full object-cover"
              alt="Hero"
            />
            <div className="absolute inset-0 bg-[#383471]/10"></div>
          </motion.div>

          <motion.div 
            style={{ y: heroTextY }}
            className="relative z-10 text-center px-6"
          >
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <div className="overflow-hidden mb-8">
                <motion.span variants={maskReveal} className="block text-[#c5a059] font-bold tracking-[0.6em] text-[10px] uppercase">
                  The Zenith of Architectural Excellence
                </motion.span>
              </div>
              
              <div className="overflow-hidden mb-4">
                <motion.h1 variants={maskReveal} className="text-6xl md:text-[10vw] font-light text-[#383471] serif leading-[0.8] tracking-tighter">
                  AVD GROUP
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-12">
                <motion.h1 variants={maskReveal} className="text-6xl md:text-[10vw] font-light text-slate-900 serif leading-[0.8] tracking-tighter italic">
                  Living Legacy.
                </motion.h1>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="flex justify-center"
              >
                <Link to="/portfolio" className="group relative bg-[#383471] text-white px-12 py-6 rounded-full text-[10px] font-bold tracking-widest overflow-hidden transition-all duration-500 uppercase">
                  <span className="relative z-10">Explore Portfolio</span>
                  <div className="absolute inset-0 bg-[#c5a059] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]"></div>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Animated Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-[1px] h-12 bg-[#383471]"
            />
          </motion.div>
        </section>

        {/* Heritage Section with Reveal Mechanics */}
        <section className="py-60 px-10 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="absolute -top-12 left-0 h-[1px] bg-black/10"
              />
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <span className="text-[#c5a059] font-bold tracking-[0.4em] text-[10px] uppercase mb-8 block">Our Heritage</span>
                <h2 className="text-5xl md:text-8xl font-light text-[#383471] serif leading-none mb-10">
                  30 Years of <br /> <span className="italic">Sheer Creation.</span>
                </h2>
                <p className="text-slate-500 text-xl leading-relaxed mb-12 max-w-lg font-light">
                  AVD Group welcomes you to a world where ‘A Class of Its Own’ isn’t just a slogan, but a lived experience.
                </p>
                
                <div className="grid grid-cols-2 gap-12 pt-12 border-t border-black/5">
                   <div>
                      <h4 className="text-5xl font-light text-[#383471] serif">
                        <Counter value={17} suffix="M+" />
                      </h4>
                      <p className="text-[9px] tracking-widest text-slate-400 font-bold uppercase mt-3">Sq.Ft Developed</p>
                   </div>
                   <div>
                      <h4 className="text-5xl font-light text-[#383471] serif">
                        <Counter value={13} suffix="k+" />
                      </h4>
                      <p className="text-[9px] tracking-widest text-slate-400 font-bold uppercase mt-3">Homes Delivered</p>
                   </div>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[3/4] rounded-sm overflow-hidden"
            >
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 2 }}
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                alt="Office" 
              />
            </motion.div>
          </div>
        </section>

        {/* Company Profile Section */}
        <section className="py-40 px-6 md:px-10 relative overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-[#f8f6f3]"></div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.03 }}
            viewport={{ once: true }}
            className="absolute -top-20 -left-20 text-[40vw] serif font-light italic text-[#383471] select-none pointer-events-none leading-none"
          >
            A
          </motion.div>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute top-20 right-20 w-72 h-72 rounded-full border border-[#c5a059]/10"
          />
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
            className="absolute top-32 right-32 w-48 h-48 rounded-full border border-[#383471]/10"
          />

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center mb-24"
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "80px" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-[1px] bg-[#c5a059] mx-auto mb-8"
              />
              <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-6 block">Who We Are</span>
              <h2 className="text-5xl md:text-8xl font-light text-[#383471] serif leading-tight">
                Our Company <br className="hidden md:block" /><span className="italic">Profile</span>
              </h2>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              {/* Image Column */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="relative"
              >
                {/* Main Image */}
                <div className="relative">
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
                      src="home-image-1.png" 
                      className="w-full h-full object-cover" 
                      alt="AVD Group Headquarters" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#383471]/30 via-transparent to-transparent"></div>
                  </motion.div>

                  {/* Floating Accent Image */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="absolute -bottom-10 -right-10 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-white hidden md:block"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=400" 
                      className="w-full h-full object-cover" 
                      alt="Luxury Interior" 
                    />
                  </motion.div>

                  {/* Decorative Line */}
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "120px" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="absolute -left-8 top-1/2 -translate-y-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#c5a059] to-transparent hidden lg:block"
                  />
                </div>

                {/* Location Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -top-6 -left-6 bg-[#383471] text-white px-8 py-6 rounded-xl shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#c5a059]/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#c5a059]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold tracking-widest uppercase text-[#c5a059]">Headquartered in</p>
                      <p className="text-xl serif font-light">Mumbai, India</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Content Column */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.4 }}
                className="space-y-10"
              >
                {/* Introduction Text */}
                <div className="relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "60px" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="h-1 bg-[#c5a059] mb-8 rounded-full"
                  />
                  <p className="text-2xl md:text-3xl text-[#383471] leading-relaxed font-light serif">
                    AVD Group is a premier real estate development company, proudly headquartered in <span className="text-[#c5a059] font-medium">Mumbai</span>.
                  </p>
                </div>

                {/* Description Cards */}
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="bg-white/80 backdrop-blur-sm p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-500"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#383471]/5 flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-[#383471]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                        </svg>
                      </div>
                      <p className="text-slate-500 text-lg leading-relaxed font-light">
                        Focused on <span className="text-[#383471] font-medium">premium developments</span> in residential, office space, and retail verticals. Our forte lies in developing innovative projects through contemporary architecture, strong project execution, and quality construction.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="bg-white/80 backdrop-blur-sm p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-500"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#c5a059]/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-[#c5a059]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                        </svg>
                      </div>
                      <p className="text-slate-500 text-lg leading-relaxed font-light">
                        We aim to build <span className="text-[#383471] font-medium">aspirational developments</span> with smart and distinctive designs, functional aesthetics, and exceptional quality finishes for our discerning customers.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="bg-gradient-to-r from-[#383471] to-[#4a4591] p-8 rounded-xl text-white shadow-lg"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-[#c5a059]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                        </svg>
                      </div>
                      <p className="text-white/90 text-lg leading-relaxed font-light">
                        AVD Group seeks to create <span className="text-[#c5a059] font-medium">landmark projects</span> and evolve continuously by staying abreast with global trends and new architectural practices.
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Verticals */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="pt-8"
                >
                  <p className="text-[10px] font-bold tracking-[0.3em] text-slate-400 uppercase mb-6">Our Verticals</p>
                  <div className="flex flex-wrap gap-4">
                    <div className="group flex items-center gap-3 bg-white px-6 py-4 rounded-full border border-slate-100 shadow-sm hover:shadow-md hover:border-[#c5a059]/30 transition-all duration-500 cursor-default">
                      <div className="w-3 h-3 bg-[#c5a059] rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                      <span className="text-sm font-medium text-slate-600">Residential</span>
                    </div>
                    <div className="group flex items-center gap-3 bg-white px-6 py-4 rounded-full border border-slate-100 shadow-sm hover:shadow-md hover:border-[#383471]/30 transition-all duration-500 cursor-default">
                      <div className="w-3 h-3 bg-[#383471] rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                      <span className="text-sm font-medium text-slate-600">Office Space</span>
                    </div>
                    <div className="group flex items-center gap-3 bg-white px-6 py-4 rounded-full border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-400/30 transition-all duration-500 cursor-default">
                      <div className="w-3 h-3 bg-slate-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                      <span className="text-sm font-medium text-slate-600">Retail</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-40 px-6 md:px-10 bg-[#383471] relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.05 }}
            viewport={{ once: true }}
            className="absolute -bottom-20 -right-20 text-[50vw] serif font-light italic text-white select-none pointer-events-none leading-none"
          >
            "
          </motion.div>

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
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
              <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-6 block">Client Stories</span>
              <h2 className="text-5xl md:text-7xl font-light text-white serif leading-tight">
                What Our Clients <span className="italic">Say</span>
              </h2>
            </motion.div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "I just love their design for all stunning details. You must know what can you do for a project before taking it, but with AVD INFRA GROUP, the sky is the limit.",
                  name: "Smita Jain",
                  title: "Happy Customer",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
                },
                {
                  quote: "I recently worked with AVD INFRA GROUP to find an investment property and I was extremely impressed with their service. The team was knowledgeable, professional, and always available to answer my questions.",
                  name: "Peter Colaso",
                  title: "Happy Client",
                  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
                },
                {
                  quote: "They took the time to understand my needs and showed me properties that fit my criteria perfectly. The entire process was smooth and stress-free, and I am now the proud owner of my dream home. Thank you AVD INFRA GROUP.",
                  name: "Mitchl Jhon",
                  title: "Happy Client",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
                },
                {
                  quote: "They took the time to understand my needs and showed me properties that fit my criteria perfectly. The entire process was smooth and stress-free, and I am now the proud owner of my dream home. Thank you AVD INFRA GROUP.",
                  name: "Mitchl Jhon",
                  title: "Happy Client",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="group"
                >
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full hover:bg-white/10 transition-all duration-500 relative">
                    {/* Quote Icon */}
                    <div className="absolute -top-4 left-8">
                      <div className="w-10 h-10 bg-[#c5a059] rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                        </svg>
                      </div>
                    </div>
                    
                    <p className="text-white/80 text-lg leading-relaxed font-light mt-6 mb-8">
                      "{testimonial.quote}"
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#c5a059]/30">
                        <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{testimonial.name}</p>
                        <p className="text-[#c5a059] text-sm">{testimonial.title}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-40 px-6 md:px-10 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
          {/* Decorative Elements */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="absolute top-40 left-10 w-64 h-64 rounded-full border border-[#383471]/5"
          />
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="absolute bottom-40 right-10 w-96 h-96 rounded-full border border-[#c5a059]/5"
          />

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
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
              <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-6 block">Leadership</span>
              <h2 className="text-5xl md:text-7xl font-light text-[#383471] serif leading-tight">
                Our <span className="italic">Team</span>
              </h2>
              <p className="text-slate-500 text-lg mt-6 max-w-2xl mx-auto font-light">
                Meet the visionaries behind AVD Group who bring decades of experience and passion to every project.
              </p>
            </motion.div>

            {/* Team Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  name: "Anil Deshmukh",
                  role: "Founder & Chairman",
                  image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
                  linkedin: "#"
                },
                {
                  name: "Vivek Agarwal",
                  role: "Managing Director",
                  image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
                  linkedin: "#"
                },
                {
                  name: "Deepak Sharma",
                  role: "Chief Architect",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
                  linkedin: "#"
                },
                {
                  name: "Neha Patel",
                  role: "Head of Design",
                  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
                  linkedin: "#"
                }
              ].map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    {/* Image Container */}
                    <div className="aspect-[3/4] overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.8 }}
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                    </div>
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#383471] via-[#383471]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      >
                        <h3 className="text-white text-xl font-medium mb-1">{member.name}</h3>
                        <p className="text-[#c5a059] text-sm font-medium tracking-wide">{member.role}</p>
                      </motion.div>
                      
                      {/* Social Link */}
                      <motion.a
                        href={member.linkedin}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        className="inline-flex items-center gap-2 mt-4 text-white/70 hover:text-white text-sm transition-colors duration-300"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Connect</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Connect With Us Section */}
        <section className="py-32 px-6 md:px-10 bg-gradient-to-br from-slate-100 via-white to-slate-50 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#383471 1px, transparent 1px), linear-gradient(90deg, #383471 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
                <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-6 block">Get In Touch</span>
                <h2 className="text-5xl md:text-6xl font-light text-[#383471] serif leading-tight mb-8">
                  Connect <span className="italic">With Us</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed font-light mb-10">
                  Ready to embark on your luxury real estate journey? Our team is here to guide you every step of the way. Reach out to us through any of the channels below.
                </p>

                {/* Contact Info Cards */}
                <div className="space-y-4">
                  <motion.a
                    href="tel:+912212345678"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex items-center gap-5 bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-[#c5a059]/30 transition-all duration-500 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#383471]/5 flex items-center justify-center group-hover:bg-[#383471] transition-colors duration-500">
                      <svg className="w-6 h-6 text-[#383471] group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">Phone</p>
                      <p className="text-[#383471] font-medium text-lg">+91 22 1234 5678</p>
                    </div>
                  </motion.a>

                  <motion.a
                    href="mailto:info@avdgroup.com"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex items-center gap-5 bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-[#c5a059]/30 transition-all duration-500 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#c5a059]/10 flex items-center justify-center group-hover:bg-[#c5a059] transition-colors duration-500">
                      <svg className="w-6 h-6 text-[#c5a059] group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">Email</p>
                      <p className="text-[#383471] font-medium text-lg">info@avdgroup.com</p>
                    </div>
                  </motion.a>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-center gap-5 bg-white p-5 rounded-xl border border-slate-100 shadow-sm"
                  >
                    <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
                      <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">Office</p>
                      <p className="text-[#383471] font-medium">AVD House, Bandra Kurla Complex,<br/>Mumbai - 400051</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Right - Social & CTA */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <div className="bg-[#383471] rounded-3xl p-10 md:p-14 text-white relative overflow-hidden">
                  {/* Decorative */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-[#c5a059]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

                  <div className="relative z-10">
                    <h3 className="text-3xl font-light serif mb-4">Follow Our Journey</h3>
                    <p className="text-white/70 font-light mb-10">
                      Stay updated with our latest projects, industry insights, and exclusive offerings.
                    </p>

                    {/* Social Links */}
                    <div className="flex flex-wrap gap-4 mb-12">
                      {[
                        { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
                        { name: 'Facebook', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                        { name: 'LinkedIn', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
                        { name: 'Twitter', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' }
                      ].map((social, index) => (
                        <motion.a
                          key={social.name}
                          href="#"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                          className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#c5a059] flex items-center justify-center transition-all duration-500 group"
                        >
                          <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                            <path d={social.icon}/>
                          </svg>
                        </motion.a>
                      ))}
                    </div>

                    {/* Newsletter */}
                    <div>
                      <p className="text-sm text-white/60 mb-4">Subscribe to our newsletter</p>
                      <div className="flex gap-3">
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#c5a059] transition-colors duration-300"
                        />
                        <button className="bg-[#c5a059] hover:bg-[#d4af6a] text-white px-8 py-4 rounded-full font-medium transition-colors duration-300">
                          Subscribe
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Inquiry Section */}
        <section className="py-60 px-10 bg-[#383471] text-white relative overflow-hidden">
           <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 0.1 }}
             className="absolute top-0 right-0 text-[30vw] serif font-light italic select-none pointer-events-none"
           >
             AVD
           </motion.div>
           
           <div className="max-w-5xl mx-auto text-center relative z-10">
              <motion.h2 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-6xl md:text-9xl font-light serif mb-20 leading-tight"
              >
                Let us curate <br /> <span className="italic font-normal">your legacy.</span>
              </motion.h2>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 1 }}
              >
                <Link to="/contact" className="inline-block border border-white/20 hover:border-[#c5a059] text-white px-20 py-8 rounded-full text-[10px] font-bold tracking-[0.4em] transition-all duration-700 uppercase group overflow-hidden relative">
                   <span className="relative z-10 group-hover:text-[#383471] transition-colors duration-500">Request Private Concierge</span>
                   <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16, 1, 0.3, 1]"></div>
                </Link>
              </motion.div>
           </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Home;
