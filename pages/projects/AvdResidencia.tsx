
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';

const AvdResidencia: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'external' | 'internal'>('external');
    const [formData, setFormData] = useState({
        comment: '',
        name: '',
        email: ''
    });

    const externalAmenities = [
        "Prominent location and premium lifestyle within arm's reach",
        "Easy accessibility at 293 metres walking distance to landmark location of 48 Kishanchand",
        "Bandra-Worli Sea Link at 9 minutes drive and local station St Augustine & Convent (Bandra) Jn-14 minutes",
        "Nearest Church located at 2 minutes drive approximately from lane 560 minutes",
        "24/7 security with CCTV surveillance and gated community access",
        "Bright and fully ventilated rooms elevated from road level of street"
    ];

    const internalAmenities = [
        "Earthquake Resistant Structure for maximum safety",
        "Modular Two Wheeler Parking & Fitness Center",
        "High speed passenger elevator for seamless movement",
        "Interlock paving style flooring throughout common areas",
        "Premium quality bedroom with ceramic & CCTV Wardrobe System",
        "Bright and fully ventilated rooms with natural lighting"
    ];

    const highlights = [
        { icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", label: "2 BHK Homes" },
        { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z", label: "Prime Zandra" },
        { icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", label: "Premium Value" }
    ];

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
    };

    return (
        <PageTransition>
            <div className="bg-[#fdfcfb]">
                {/* Hero Section with Parallax Effect */}
                <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                    {/* Background Image with Gradient Overlay */}
                    <div className="absolute inset-0">
                        <motion.div
                            initial={{ scale: 1.1 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 1.5 }}
                            className="w-full h-full"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=2000"
                                className="w-full h-full object-cover"
                                alt="Avd Residencia Hero"
                            />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-b from-[#383471]/90 via-[#383471]/70 to-[#383471]/90"></div>

                        {/* Animated Decorative Elements */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 0.1, scale: 1 }}
                            transition={{ duration: 2, delay: 0.5 }}
                            className="absolute top-20 left-20 w-64 h-64 border border-[#c5a059]/30 rounded-full"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 0.1, scale: 1 }}
                            transition={{ duration: 2, delay: 0.8 }}
                            className="absolute bottom-20 right-20 w-96 h-96 border border-white/10 rounded-full"
                        />
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-10 text-center px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                        >
                            {/* Decorative Line */}
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '80px' }}
                                transition={{ duration: 1, delay: 0.8 }}
                                className="h-[2px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent mx-auto mb-8"
                            />

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white serif mb-4">
                                <span className="text-[#c5a059]">||</span> Avd Residencia <span className="text-[#c5a059]">||</span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.6 }}
                                className="text-white/60 text-lg md:text-xl font-light tracking-wide mb-8"
                            >
                                Premium Lifestyle Within Arm's Reach
                            </motion.p>

                            {/* Breadcrumb */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.9 }}
                                className="flex items-center justify-center gap-3"
                            >
                                <Link to="/" className="text-white/50 hover:text-[#c5a059] transition-colors duration-300 text-sm font-light">Home</Link>
                                <span className="text-[#c5a059]">/</span>
                                <Link to="/projects" className="text-white/50 hover:text-[#c5a059] transition-colors duration-300 text-sm font-light">Projects</Link>
                                <span className="text-[#c5a059]">/</span>
                                <span className="text-[#c5a059] text-sm font-light">Avd Residencia</span>
                            </motion.div>
                        </motion.div>

                        {/* Scroll Indicator */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 1.2 }}
                            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                        >
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
                            >
                                <motion.div className="w-1 h-2 bg-[#c5a059] rounded-full" />
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Developer Badge Section */}
                <section className="py-16 bg-white relative overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.02 }}
                        viewport={{ once: true }}
                        className="absolute -top-20 -right-20 text-[30vw] serif font-light italic text-[#383471] select-none pointer-events-none"
                    >
                        R
                    </motion.div>

                    <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-4 block">Prominent Location and Premium Lifestyle</span>
                            <h2 className="text-3xl md:text-5xl font-light text-[#383471] serif">
                                Built By <span className="italic text-[#c5a059]">AVD Developers</span>
                            </h2>
                        </motion.div>
                    </div>
                </section>

                {/* Main Building Showcase */}
                <section className="py-20 px-6 md:px-10 bg-gradient-to-b from-white to-slate-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            {/* Building Image */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="relative"
                            >
                                <motion.div
                                    initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
                                    whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative z-10"
                                >
                                    <img
                                src="/PortfolioProjects/avdRecidencia.png"
                                        alt="Avd Residencia Building"
                                        className="w-full rounded-2xl shadow-2xl shadow-[#383471]/20"
                                    />
                                </motion.div>

                                {/* Floating Stats Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.5 }}
                                    className="absolute -bottom-8 -right-8 bg-gradient-to-br from-[#383471] to-[#4a4591] p-8 rounded-2xl text-white shadow-xl z-20 hidden md:block"
                                >
                                    <div className="flex items-center gap-6">
                                        <div>
                                            <h3 className="text-4xl font-light serif">28</h3>
                                            <p className="text-white/70 text-sm">Flats</p>
                                        </div>
                                        <div className="w-px h-12 bg-white/20"></div>
                                        <div>
                                            <h3 className="text-4xl font-light serif">2</h3>
                                            <p className="text-white/70 text-sm">BHK Units</p>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Decorative Elements */}
                                <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-[#c5a059]/20 rounded-xl -z-10"></div>
                                <div className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-[#383471]/10 rounded-full -z-10"></div>
                            </motion.div>

                            {/* Content */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.2 }}
                            >
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '60px' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1 }}
                                    className="h-1 bg-gradient-to-r from-[#c5a059] to-[#d4b577] mb-8 rounded-full"
                                />

                                <h2 className="text-3xl md:text-4xl font-light text-[#383471] serif leading-tight mb-6">
                                    Designed For Your <br />
                                    <span className="italic text-[#c5a059]">Convenience...</span>
                                </h2>

                                <p className="text-slate-600 text-lg leading-relaxed font-light mb-8">
                                    AVD RESIDENCIA is located on Zandra Junction Road - a residential building of 2 BHK LUXURY APARTMENTS with excellent connectivity and premium amenities. The development is well planned, well lit, aiming a dream home that will remain a treasure. We have meticulously designed homes to match your lifestyle and personality. At AVD Residencia, we present you with a luxury, stylish, and budget-friendly, giving you properties that fit all your requirements and stand out.
                                </p>

                                <div className="bg-gradient-to-r from-[#383471]/5 to-transparent p-6 rounded-xl border-l-4 border-[#c5a059]">
                                    <h3 className="text-xl font-medium text-[#383471] serif mb-2">
                                        ~ AVD RESIDENCIA Is located At
                                    </h3>
                                    <p className="text-slate-600 mt-2">
                                        Zandra Junction Road, Opp. Full Mall System Road, C, Mumbai - 400092
                                    </p>
                                </div>

                                {/* Project Specifics */}
                                <div className="bg-slate-50 p-6 rounded-xl mt-6 border border-slate-200">
                                    <h4 className="text-lg font-semibold text-[#383471] mb-3">PROJECT LOCATION:</h4>
                                    <ul className="space-y-2 text-slate-600">
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#c5a059]">●</span>
                                            A walking of 293 metres walking to Bandra landmark location of 48 Kishanchand
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#c5a059]">●</span>
                                            Bandra-Worli Sea Link @ 9 minutes drive and local station (St Augustine & Convent Bandra Jn-14 minutes)
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#c5a059]">●</span>
                                            Nearest Church located @ 2 mins approaching walk from lane 560 minutes
                                        </li>
                                    </ul>
                                </div>

                                {/* Highlights */}
                                <div className="grid grid-cols-3 gap-4 mt-10">
                                    {highlights.map((item, index) => (
                                        <motion.div
                                            key={item.label}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="text-center group"
                                        >
                                            <div className="w-14 h-14 mx-auto mb-3 bg-[#383471]/5 rounded-xl flex items-center justify-center group-hover:bg-[#c5a059]/10 transition-colors duration-300">
                                                <svg className="w-6 h-6 text-[#c5a059]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon} />
                                                </svg>
                                            </div>
                                            <p className="text-sm text-slate-600 font-medium">{item.label}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Premium Living Section */}
                <section className="py-16 px-6 md:px-10 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-4 block">Luxury Features</span>
                            <h2 className="text-3xl md:text-4xl font-light text-[#383471] serif">
                                Enjoy A <span className="italic text-[#c5a059]">Premium Living</span> With Premium Amenities
                            </h2>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", title: "Earthquake Resistant Structure" },
                                { icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", title: "Modular Two Wheeler Parking" },
                                { icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z", title: "Fitness Center" },
                                { icon: "M5 10l7-7m0 0l7 7m-7-7v18", title: "High Speed Passenger Elevator" },
                                { icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z", title: "Interlock Paving Style Flooring" },
                                { icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z", title: "CCTV Surveillance System" }
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center gap-4 p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#c5a059]/30 transition-all duration-300 group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-[#383471]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c5a059]/20 transition-colors duration-300">
                                        <svg className="w-6 h-6 text-[#c5a059]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={feature.icon} />
                                        </svg>
                                    </div>
                                    <p className="text-slate-700 font-medium">{feature.title}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Amenities Section with Tabs */}
                <section className="py-24 px-6 md:px-10 bg-[#383471] relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0" style={{
                            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                            backgroundSize: '40px 40px'
                        }}></div>
                    </div>

                    <div className="max-w-6xl mx-auto relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <span className="text-[#c5a059] font-bold tracking-[0.5em] text-[10px] uppercase mb-4 block">Features & Facilities</span>
                            <h2 className="text-4xl md:text-5xl font-light text-white serif">
                                World-Class <span className="italic">Amenities</span>
                            </h2>
                        </motion.div>

                        {/* Tab Switcher */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex justify-center gap-4 mb-12"
                        >
                            <button
                                onClick={() => setActiveTab('external')}
                                className={`px-8 py-4 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-500 ${activeTab === 'external'
                                    ? 'bg-[#c5a059] text-white shadow-lg shadow-[#c5a059]/30'
                                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                                    }`}
                            >
                                || External Amenities ||
                            </button>
                            <button
                                onClick={() => setActiveTab('internal')}
                                className={`px-8 py-4 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-500 ${activeTab === 'internal'
                                    ? 'bg-[#c5a059] text-white shadow-lg shadow-[#c5a059]/30'
                                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                                    }`}
                            >
                                || Internal Amenities ||
                            </button>
                        </motion.div>

                        {/* Amenities List */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                            >
                                {(activeTab === 'external' ? externalAmenities : internalAmenities).map((amenity, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-start gap-4 bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-[#c5a059]/30 transition-all duration-300 group"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-[#c5a059]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c5a059]/30 transition-colors duration-300">
                                            <svg className="w-5 h-5 text-[#c5a059]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <p className="text-white/80 font-light leading-relaxed">{amenity}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </section>

                {/* Brand Showcase Section */}
                <section className="py-20 px-6 md:px-10 bg-gradient-to-b from-slate-50 to-white">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24"
                        >
                            {/* AVD Residencia Logo */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                className="text-center"
                            >
                                <div className="bg-gradient-to-br from-[#f5e6c8] to-[#e8d4a8] p-10 rounded-2xl shadow-xl border-2 border-[#c5a059]/30">
                                    <div className="flex items-center gap-3">
                                        <div className="flex flex-col">
                                            <span className="text-[#383471] text-xs font-bold tracking-widest">AVD</span>
                                            <span className="text-[#383471] text-3xl font-light serif">RESIDENCIA</span>
                                        </div>
                                        <div className="w-px h-16 bg-[#c5a059]/40"></div>
                                        <div className="flex flex-col items-center">
                                            <div className="w-12 h-12 border-2 border-[#383471] rounded-lg flex items-center justify-center rotate-45">
                                                <span className="text-[#383471] font-bold text-lg -rotate-45">*</span>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-[#c5a059] text-xs mt-3 tracking-widest uppercase font-bold">— ZANDRA —</p>
                                </div>
                            </motion.div>

                            {/* Divider */}
                            <div className="hidden md:block w-px h-32 bg-gradient-to-b from-transparent via-[#c5a059] to-transparent"></div>
                            <div className="md:hidden h-px w-32 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent"></div>

                            {/* AVD Group Logo */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                className="text-center"
                            >
                                <div className="bg-white p-10 rounded-2xl shadow-xl border border-slate-100">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 relative">
                                            <div className="absolute inset-0 border-2 border-[#383471] rotate-45"></div>
                                            <div className="absolute inset-2 border-2 border-[#383471] rotate-45"></div>
                                            <div className="absolute inset-4 border-2 border-[#383471] rotate-45 flex items-center justify-center">
                                                <div className="w-2 h-2 bg-[#383471] rounded-full -rotate-45"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-black text-[#383471] tracking-wider">AVD <span className="text-[#c5a059]">GROUP</span></h2>
                                        </div>
                                    </div>
                                    <p className="text-slate-400 text-sm mt-3">Excellence in Real Estate</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Contact Form Section */}
                <section className="py-24 px-6 md:px-10 bg-white relative overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.02 }}
                        viewport={{ once: true }}
                        className="absolute -bottom-20 -left-20 text-[40vw] serif font-light italic text-[#383471] select-none pointer-events-none"
                    >
                        C
                    </motion.div>

                    <div className="max-w-3xl mx-auto relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: '60px' }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="h-1 bg-[#c5a059] mx-auto mb-8 rounded-full"
                            />
                            <h2 className="text-4xl md:text-5xl font-light text-[#383471] serif mb-4">
                                Get In <span className="italic">Touch</span>
                            </h2>
                            <p className="text-slate-500 font-light">Interested in Avd Residencia? Drop us a message and we'll get back to you.</p>
                        </motion.div>

                        <motion.form
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            onSubmit={handleFormSubmit}
                            className="space-y-6"
                        >
                            <div>
                                <textarea
                                    placeholder="Your Comments*"
                                    rows={5}
                                    value={formData.comment}
                                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/10 transition-all duration-300 resize-none"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input
                                    type="text"
                                    placeholder="Your Name*"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/10 transition-all duration-300"
                                    required
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email*"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/10 transition-all duration-300"
                                    required
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="group bg-gradient-to-r from-[#383471] to-[#4a4591] text-white px-10 py-4 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-500 hover:shadow-xl hover:shadow-[#383471]/30 flex items-center gap-3"
                            >
                                Submit
                                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </motion.button>
                        </motion.form>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 px-6 md:px-10 bg-gradient-to-br from-[#383471] via-[#383471] to-[#2a2654] text-white relative overflow-hidden">
                    {/* Animated Background Elements */}
                    <motion.div
                        animate={{
                            rotate: [0, 360],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 20, repeat: Infinity }}
                        className="absolute top-10 right-10 w-64 h-64 border border-[#c5a059]/10 rounded-full"
                    />
                    <motion.div
                        animate={{
                            rotate: [360, 0],
                            scale: [1, 1.2, 1]
                        }}
                        transition={{ duration: 25, repeat: Infinity }}
                        className="absolute bottom-10 left-10 w-96 h-96 border border-white/5 rounded-full"
                    />

                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <motion.h2
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="text-4xl md:text-6xl font-light serif mb-8 leading-tight"
                        >
                            Ready to make <br />
                            <span className="italic text-[#c5a059]">Avd Residencia</span> your home?
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="text-white/70 text-lg mb-12 font-light max-w-2xl mx-auto"
                        >
                            Experience the perfect blend of luxury, comfort, and convenience at Zandra. Schedule a visit today.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 1 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 bg-[#c5a059] hover:bg-[#d4b577] text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest transition-all duration-500 shadow-lg shadow-[#c5a059]/30"
                            >
                                SCHEDULE A VISIT
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                            <a
                                href="tel:+919820123456"
                                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest transition-all duration-500"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                CALL US NOW
                            </a>
                        </motion.div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default AvdResidencia;
