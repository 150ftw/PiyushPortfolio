import React from 'react';
import { motion } from 'framer-motion';

const BAR_HEIGHTS = [
  [0.35, 0.95, 0.45],
  [0.85, 0.3, 0.9],
  [0.4, 1, 0.55],
  [0.9, 0.4, 0.85],
  [0.3, 0.8, 0.4],
];

const AudioSpectrum = ({ color = '#fff', height = 16 }) => (
  <span
    aria-hidden="true"
    style={{
      display: 'inline-flex',
      alignItems: 'flex-end',
      gap: '2.5px',
      height: `${height}px`,
    }}
  >
    {BAR_HEIGHTS.map((keyframes, idx) => (
      <motion.span
        key={idx}
        animate={{ scaleY: keyframes }}
        transition={{
          duration: 0.75 + idx * 0.11,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        style={{
          width: '2.5px',
          height: '100%',
          background: color,
          borderRadius: '999px',
          transformOrigin: 'bottom',
        }}
      />
    ))}
  </span>
);

export default AudioSpectrum;
