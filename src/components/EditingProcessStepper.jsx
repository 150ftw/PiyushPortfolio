import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playClick } from '../utils/sfx';

const STEPS = [
  {
    num: '01',
    title: 'Raw Ingest & Hook Audit',
    subtitle: 'Finding the 3-second scroll stopper',
    desc: 'Every frame is scrubbed to isolate the strongest emotional beat, visual hook, and pacing anchor before a single cut is locked.',
    deliverables: ['Proxy workflow & multicam sync', 'First 3-second retention hook', 'Storyline & beat sheet'],
  },
  {
    num: '02',
    title: 'Rhythmic Assembly & Pacing',
    subtitle: 'Zero dead air, constant momentum',
    desc: 'Precision J/L-cuts, pattern interrupts every 4–7 seconds, and seamless B-roll layering engineered to eliminate viewer drop-off.',
    deliverables: ['Frame-accurate rhythmic cuts', 'B-Roll & archival sourcing', 'Pattern-interrupt cadence'],
  },
  {
    num: '03',
    title: 'VFX, Motion & Typography',
    subtitle: 'After Effects kinetic polish',
    desc: 'Custom 3D camera tracking, RSMB speed ramps, UI callouts, and kinetic typography that reinforce the narrative without clutter.',
    deliverables: ['2D/3D kinetic typography', 'Speed ramps & optical flow', 'Custom HUD & UI overlays'],
  },
  {
    num: '04',
    title: 'Color Grade & Sound Mix',
    subtitle: 'Cinema-grade finish & mastering',
    desc: 'DaVinci Resolve node-based grading paired with layered Foley, sub-bass risers, and -14 LUFS loudness mastering for every platform.',
    deliverables: ['DaVinci Resolve CST + LUT', 'Multi-layer SFX & Foley', '4K master + vertical exports'],
  },
];

const EditingProcessStepper = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STEPS[activeIndex];

  return (
    <div
      style={{
        background: 'rgba(12, 12, 18, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '28px',
        padding: 'clamp(20px, 4vw, 40px)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Step Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', marginBottom: '32px' }}>
        {STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => {
                playClick();
                setActiveIndex(idx);
              }}
              style={{
                position: 'relative',
                textAlign: 'left',
                padding: '16px 18px',
                borderRadius: '18px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(255, 255, 255, 0.02)',
                color: '#fff',
                cursor: 'pointer',
                overflow: 'hidden',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="processStepHighlight"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.28), rgba(126, 34, 206, 0.16))',
                    border: '1px solid rgba(168, 85, 247, 0.65)',
                    borderRadius: '18px',
                  }}
                />
              )}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: isActive ? '#e9d5ff' : 'rgba(255,255,255,0.45)' }}>
                  STEP {step.num}
                </span>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.98rem', marginTop: '4px' }}>
                  {step.title}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Step Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.num}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '28px',
            alignItems: 'center',
            paddingTop: '8px',
          }}
        >
          <div>
            <span style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#a855f7', letterSpacing: '0.1em' }}>
              {current.num} // {current.subtitle.toUpperCase()}
            </span>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, margin: '10px 0 14px' }}>
              {current.title}
            </h3>
            <p style={{ opacity: 0.72, lineHeight: 1.7, fontSize: '1rem', margin: 0 }}>
              {current.desc}
            </p>
          </div>

          <div
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '18px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <span style={{ fontFamily: 'monospace', fontSize: '0.74rem', opacity: 0.5, letterSpacing: '0.1em' }}>
              KEY DELIVERABLES
            </span>
            {current.deliverables.map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.94rem', color: 'rgba(255,255,255,0.88)' }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 8px #a855f7', flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default EditingProcessStepper;
