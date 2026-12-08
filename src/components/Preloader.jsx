import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsDone(true);
      return;
    }

    const start = performance.now();
    const duration = 1250; // 1.25s crisp studio intro

    let rafId;
    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setIsDone(true), 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#050507',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 'clamp(24px, 5vw, 60px)',
            color: '#fff',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: 0.6, fontSize: '0.8rem', letterSpacing: '0.18em', fontFamily: 'Outfit, sans-serif' }}>
            <span>LOADING REEL</span>
            <span>24 FPS // 4K</span>
          </div>

          <div style={{ textAlign: 'center' }}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                fontFamily: "'Archivo Black', sans-serif",
                fontSize: 'clamp(2rem, 6vw, 4.5rem)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              PIYUSH RAWAT
            </motion.h2>
            <p style={{ marginTop: '10px', opacity: 0.5, fontFamily: 'Outfit, sans-serif', letterSpacing: '0.2em', fontSize: '0.8rem', textTransform: 'uppercase' }}>
              Video Editor &amp; Motion Designer
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
            <div style={{ flex: 1, height: '2px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #a855f7, #ec4899)',
                  boxShadow: '0 0 16px rgba(168, 85, 247, 0.8)',
                }}
              />
            </div>
            <span
              style={{
                fontFamily: "'Archivo Black', sans-serif",
                fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                lineHeight: 0.9,
                color: '#a855f7',
              }}
            >
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
