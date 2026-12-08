import React from 'react';
import { motion, useMotionValue, useMotionTemplate, useTransform } from 'framer-motion';

const TiltCard = ({ children, className = '', style = {}, variants, initial, whileInView, viewport }) => {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const glareX = useMotionValue(0);
  const glareY = useMotionValue(0);

  const rotateX = useTransform(y, [0, 1], [6, -6]);
  const rotateY = useTransform(x, [0, 1], [-6, 6]);

  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}px ${glareY}px, rgba(168, 85, 247, 0.16), transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px);
    y.set(py);
    glareX.set(e.clientX - rect.left);
    glareY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        position: 'relative',
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
        overflow: 'hidden',
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: glareBg,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
        {children}
      </div>
    </motion.div>
  );
};

export default TiltCard;
