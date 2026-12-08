import React from 'react';
import { motion, useScroll } from 'framer-motion';
import { Link } from 'react-router-dom';

const EditorHUD = ({ isMobile }) => {
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* Top Playhead Progress Bar */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #a855f7, #ec4899)',
          transformOrigin: '0%',
          scaleX: scrollYProgress,
          zIndex: 1500,
          pointerEvents: 'none',
        }}
      />

      {/* Bottom Floating HUD */}
      <div
        style={{
          position: 'fixed',
          bottom: isMobile ? '14px' : '24px',
          left: isMobile ? '14px' : '28px',
          right: isMobile ? '14px' : '28px',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          pointerEvents: 'none',
          zIndex: 1200,
        }}
      >
        {/* Availability Pill */}
        <Link
          to="/inquiry"
          style={{
            marginLeft: 'auto',
            pointerEvents: 'all',
            textDecoration: 'none',
            padding: '8px 16px',
            borderRadius: '999px',
            background: 'rgba(10, 10, 14, 0.78)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(168, 85, 247, 0.35)',
            color: '#fff',
            fontFamily: 'Outfit, sans-serif',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.04em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45)',
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.35, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#22c55e',
              boxShadow: '0 0 10px #22c55e',
            }}
          />
          Available for Projects
        </Link>
      </div>
    </>
  );
};

export default EditorHUD;
