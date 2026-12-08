import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useSpring, AnimatePresence, motion } from 'framer-motion';
import { ReactLenis } from 'lenis/react';

// Components
import Layout from './components/Layout';
import EditorHUD from './components/EditorHUD';
import Preloader from './components/Preloader';
import FilmGrain from './components/FilmGrain';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Expertise from './pages/Expertise';
import Contact from './pages/DirectReach';
import Inquiry from './pages/Inquiry';
import ThankYou from './pages/ThankYou';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const App = () => {
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  // Mouse Glow Position (Springs) - Shared logic
  const mouseX = useSpring(0, { stiffness: 60, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 60, damping: 25 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <Preloader />
      <FilmGrain />
      <EditorHUD isMobile={isMobile} />
      <Layout isMobile={isMobile} mouseX={mouseX} mouseY={mouseY}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home isMobile={isMobile} /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/work" element={<PageTransition><Work /></PageTransition>} />
            <Route path="/expertise" element={<PageTransition><Expertise /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/inquiry" element={<PageTransition><Inquiry /></PageTransition>} />
            <Route path="/thank-you" element={<PageTransition><ThankYou /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </ReactLenis>
  );
};

export default App;
