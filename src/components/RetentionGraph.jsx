import React from 'react';
import { motion } from 'framer-motion';

const RetentionGraph = () => {
  return (
    <div
      style={{
        background: 'rgba(12, 12, 18, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '28px',
        padding: 'clamp(20px, 4vw, 36px)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: '#a855f7', letterSpacing: '0.1em' }}>
            AUDIENCE RETENTION ANALYTICS
          </span>
          <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 800, margin: '6px 0 0' }}>
            Standard Edit vs. <span className="text-accent">Piyush Rawat Cut</span>
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '18px', fontSize: '0.82rem', fontFamily: 'Outfit, sans-serif' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.55)' }}>
            <span style={{ width: '10px', height: '3px', background: 'rgba(255,255,255,0.35)', borderRadius: '2px' }} />
            Average Edit (38%)
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#e9d5ff', fontWeight: 700 }}>
            <span style={{ width: '10px', height: '3px', background: '#a855f7', boxShadow: '0 0 8px #a855f7', borderRadius: '2px' }} />
            High-Retention Cut (72%+)
          </span>
        </div>
      </div>

      <div style={{ position: 'relative', width: '100%' }}>
        <svg viewBox="0 0 800 260" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
          <defs>
            <linearGradient id="retentionGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {[50, 110, 170, 230].map((y, idx) => (
            <g key={y}>
              <line x1="40" y1={y} x2="780" y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
              <text x="0" y={y + 4} fill="rgba(255,255,255,0.35)" fontSize="11" fontFamily="monospace">
                {100 - idx * 25}%
              </text>
            </g>
          ))}

          {/* Standard Edit Baseline Curve */}
          <motion.path
            d="M 40 50 Q 160 135 280 165 T 540 190 T 780 205"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          {/* Area Fill Under High Retention Curve */}
          <motion.path
            d="M 40 50 C 140 52, 200 72, 290 76 C 390 80, 460 72, 560 88 C 650 100, 720 96, 780 104 L 780 230 L 40 230 Z"
            fill="url(#retentionGlow)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.3 }}
          />

          {/* Piyush Rawat High Retention Curve */}
          <motion.path
            d="M 40 50 C 140 52, 200 72, 290 76 C 390 80, 460 72, 560 88 C 650 100, 720 96, 780 104"
            fill="none"
            stroke="#a855f7"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.75))' }}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Key Annotation Markers */}
          {[
            { cx: 110, cy: 55, label: '0:03 Hook Lock' },
            { cx: 340, cy: 76, label: 'Pattern Interrupt' },
            { cx: 560, cy: 88, label: 'SFX + Pacing Peak' },
            { cx: 780, cy: 104, label: '72% Retained' },
          ].map((pt, i) => (
            <motion.g
              key={pt.label}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.18, duration: 0.4 }}
            >
              <circle cx={pt.cx} cy={pt.cy} r="6" fill="#fff" stroke="#a855f7" strokeWidth="3" />
              <text
                x={pt.cx}
                y={pt.cy - 14}
                textAnchor={i === 3 ? 'end' : 'middle'}
                fill="#e9d5ff"
                fontSize="11"
                fontWeight="700"
                fontFamily="Outfit, sans-serif"
              >
                {pt.label}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default RetentionGraph;
