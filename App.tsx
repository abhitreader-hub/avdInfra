
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import SocialFloat from './components/SocialFloat';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import AminAlturas from './pages/projects/AminAlturas';
import AvdAvadh from './pages/projects/AvdAvadh';
import AvdResidencia from './pages/projects/AvdResidencia';
import TheBusinessPoint from './pages/projects/TheBusinessPoint';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/amin-alturas" element={<AminAlturas />} />
        <Route path="/projects/avd-avadh" element={<AvdAvadh />} />
        <Route path="/projects/avd-residencia" element={<AvdResidencia />} />
        <Route path="/projects/the-business-point" element={<TheBusinessPoint />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#fdfcfb] flex flex-col selection:bg-[#b3914d]/30 selection:text-slate-900">
        {/* <SocialFloat /> */}
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
        {/* <AIAssistant /> */}
      </div>
    </Router>
  );
};

export default App;
