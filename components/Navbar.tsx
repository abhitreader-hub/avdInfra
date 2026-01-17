
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT US', path: '/about' },
  ];

  const projectDropdownItems = [
    { name: 'Amin Alturas', path: '/projects/amin-alturas' },
    { name: 'Avd Avadh', path: '/projects/avd-avadh' },
    { name: 'Avd Residencia', path: '/projects/avd-residencia' },
    { name: 'The Business Point', path: '/projects/the-business-point' },
  ];

  const rightLinks = [
    { name: 'PORTFOLIO', path: '/portfolio' },
    { name: 'PROJECTS', path: '/projects', hasDropdown: true },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none p-6 md:p-8">
      <LayoutGroup>
        <motion.div
          layout
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex flex-col bg-white/85 backdrop-blur-2xl border border-black/5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] ${scrolled
            ? 'rounded-full px-8 py-2 max-w-max items-center'
            : 'rounded-2xl px-12 py-5 w-full max-w-[1400px]'
            }`}
        >
          {/* Main Content Row */}
          <div className="flex items-center justify-between w-full">

            {/* Left Nav Group */}
            <div className={`flex items-center space-x-8 ${scrolled ? 'mr-8' : 'flex-1 justify-start'}`}>
              {leftLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[9px] font-black tracking-[0.3em] transition-all duration-500 hover:text-[#c5a059] relative group ${location.pathname === link.path ? 'text-[#383471]' : 'text-slate-400'
                    }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-[1px] bg-[#c5a059] transition-all duration-500 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
              ))}
              {!scrolled && <div className="w-[1px] h-4 bg-black/10"></div>}
            </div>

            {/* Logo Brand Identity */}
            <motion.div layout className={`flex flex-col items-center px-6 transition-all duration-700 ${scrolled ? 'scale-75' : 'scale-100'}`}>
              <Link to="/" className="group flex flex-col items-center">
                {/* Logo Image Placeholder - Using the description from the provided image */}
                <div className="relative flex flex-col items-center">
                  <img
                    src="logo.png"
                    alt="AVD GROUP"
                    className={`transition-all duration-700 ${scrolled ? 'h-8' : 'h-14'}`}
                    onError={(e) => {
                      // Fallback if image fails - Stylized text mimicking the logo
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        const fallback = document.createElement('div');
                        fallback.className = "flex flex-col items-center";
                        fallback.innerHTML = `<span class="text-2xl font-black tracking-tighter text-[#383471]">AVD <span class="text-[#c5a059]">GROUP</span></span>`;
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                </div>
              </Link>
            </motion.div>

            {/* Right Nav Group */}
            <div className={`flex items-center space-x-8 ${scrolled ? 'ml-8' : 'flex-1 justify-end'}`}>
              {!scrolled && <div className="w-[1px] h-4 bg-black/10"></div>}
              {rightLinks.map((link) => (
                link.hasDropdown ? (
                  <div
                    key={link.path}
                    className="relative"
                    onMouseEnter={() => setProjectsDropdownOpen(true)}
                    onMouseLeave={() => setProjectsDropdownOpen(false)}
                  >
                    <Link
                      to={link.path}
                      className={`text-[9px] font-black tracking-[0.3em] transition-all duration-500 hover:text-[#c5a059] relative group flex items-center gap-1 ${location.pathname.startsWith('/projects') ? 'text-[#383471]' : 'text-slate-400'
                        }`}
                    >
                      {link.name}
                      <svg
                        className={`w-2 h-2 transition-transform duration-300 ${projectsDropdownOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                      </svg>
                      <span className={`absolute -bottom-1 left-0 h-[1px] bg-[#c5a059] transition-all duration-500 ${location.pathname.startsWith('/projects') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                    </Link>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {projectsDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-4 min-w-[180px] bg-[#2a2a2a] rounded-lg shadow-2xl overflow-hidden z-50"
                        >
                          <div className="py-2">
                            {projectDropdownItems.map((item, index) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                className="block px-5 py-3 text-white/90 text-sm font-medium hover:bg-[#3a3a3a] hover:text-[#c5a059] transition-all duration-200"
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-[9px] font-black tracking-[0.3em] transition-all duration-500 hover:text-[#c5a059] relative group ${location.pathname === link.path ? 'text-[#383471]' : 'text-slate-400'
                      }`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 h-[1px] bg-[#c5a059] transition-all duration-500 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </Link>
                )
              ))}

              {/* Dynamic Action Button in Dock */}
              <AnimatePresence>
                {scrolled && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="pl-6 border-l border-black/5"
                  >
                    <Link to="/contact" className="text-[8px] font-black tracking-[0.3em] bg-[#383471] text-white px-5 py-2 rounded-full hover:bg-[#c5a059] transition-all">
                      INQUIRE
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </LayoutGroup>
    </nav>
  );
};

export default Navbar;
