
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-32 pb-12 px-8 border-t border-slate-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
        <div className="lg:col-span-2">
          <Link to="/" className="mb-8 block">
            <span className="text-3xl font-black tracking-tighter text-[#383471]">
              AVD <span className="text-[#c5a059]">GROUP</span><span className="text-[#c5a059]">.</span>
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm font-medium mb-8">
            The world's premier destination for luxury architectural living. AVD Group creates spaces that redefine the standard of excellence globally.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#c5a059] transition-colors"><i className="fa-brands fa-facebook-f text-sm"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#c5a059] transition-colors"><i className="fa-brands fa-instagram text-sm"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#c5a059] transition-colors"><i className="fa-brands fa-linkedin-in text-sm"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#c5a059] transition-colors"><i className="fa-brands fa-youtube text-sm"></i></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-slate-900 font-black mb-8 tracking-[0.2em] uppercase text-[10px]">Company</h4>
          <ul className="space-y-4 text-xs font-bold tracking-widest text-slate-500">
            <li><Link to="/about" className="hover:text-[#c5a059] transition-colors">Our Story</Link></li>
            <li><Link to="/projects" className="hover:text-[#c5a059] transition-colors">Impact</Link></li>
            <li><Link to="/contact" className="hover:text-[#c5a059] transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-[#c5a059] transition-colors">Media Center</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-900 font-black mb-8 tracking-[0.2em] uppercase text-[10px]">Developments</h4>
          <ul className="space-y-4 text-xs font-bold tracking-widest text-slate-500">
            <li><Link to="/projects" className="hover:text-[#c5a059] transition-colors">Residential</Link></li>
            <li><Link to="/projects" className="hover:text-[#c5a059] transition-colors">Commercial</Link></li>
            <li><Link to="/portfolio" className="hover:text-[#c5a059] transition-colors">Global Portfolio</Link></li>
            <li><Link to="/projects" className="hover:text-[#c5a059] transition-colors">Upcoming launches</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-900 font-black mb-8 tracking-[0.2em] uppercase text-[10px]">Contact Us</h4>
          <div className="space-y-6 text-xs font-bold tracking-widest text-slate-500">
            <p className="leading-relaxed">Nexus Chambers, Borivali East, Mumbai- 400066</p>
            <p>+91 8989 72 4545</p>
            <p>admin@avdgroup.com</p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-slate-300 text-[9px] font-black tracking-[0.4em] uppercase">
        <p>&copy; 2025 AVD GROUP LUXURY ESTATES. ENERGIZING HAPPINESS.</p>
        <div className="flex space-x-12">
          <Link to="/" className="hover:text-[#c5a059] transition-colors">PRIVACY</Link>
          <Link to="/" className="hover:text-[#c5a059] transition-colors">TERMS</Link>
          <Link to="/" className="hover:text-[#c5a059] transition-colors">DISCLAIMER</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
