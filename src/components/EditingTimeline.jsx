import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { playHover } from '../utils/sfx';

const tracks = [
  {
    label: 'V3 // VFX & MOTION',
    color: '#a855f7',
    clips: [
      { left: '6%', width: '18%', title: '3D Camera Track' },
      { left: '34%', width: '24%', title: 'Kinetic Type + Glow' },
      { left: '68%', width: '22%', title: 'Speed Ramp + RSMB' },
    ],
  },
  {
    label: 'V2 // COLOR GRADE',
    color: '#ec4899',
    clips: [
      { left: '2%', width: '44%', title: 'CST Rec.709 + Halation' },
      { left: '49%', width: '47%', title: 'Custom Kodak 2383 LUT' },
    ],
  },
  {
    label: 'V1 // PRIMARY CUTS',
    color: '#6366f1',
    clips: [
      { left: '0%', width: '22%', title: 'Hook (0-3s)' },
      { left: '23%', width: '27%', title: 'A-Roll + Pattern Interrupt' },
      { left: '51%', width: '21%', title: 'B-Roll Narrative' },
      { left: '73%', width: '27%', title: 'Climax & CTA' },
    ],
  },
  {
    label: 'A1 // SFX & FOLEY',
    color: '#10b981',
    clips: [
      { left: '4%', width: '14%', title: 'Whoosh + Riser' },
      { left: '22%', width: '19%', title: 'Sub-Bass Hit' },
      { left: '48%', width: '20%', title: 'Ambience Bed' },
      { left: '72%', width: '24%', title: 'Impact + Echo Tail' },
    ],
  },
];

const EditingTimeline = () => {
  const [hoveredClip, setHoveredClip] = useState(null);

  return (
    <div
      style={{
        background: 'rgba(12, 12, 18, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '24px',
        padding: 'clamp(16px, 3vw, 28px)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '18px',
          paddingBottom: '12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.08em' }}>
          SEQUENCE: MASTER_EDIT_FINAL_V4.PRPROJ
        </span>
        <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', color: '#e9d5ff', fontWeight: 600 }}>
          {hoveredClip ? `Active Layer: ${hoveredClip}` : 'Hover any clip to inspect workflow'}
        </span>
      </div>

      {/* Animated Playhead */}
      <motion.div
        animate={{ left: ['4%', '96%', '4%'] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '64px',
          bottom: '20px',
          width: '2px',
          background: '#a855f7',
          boxShadow: '0 0 14px rgba(168, 85, 247, 0.9)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-6px',
            left: '-5px',
            width: '12px',
            height: '12px',
            background: '#a855f7',
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          }}
        />
      </motion.div>

      {/* Tracks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {tracks.map((track) => (
          <div key={track.label} style={{ display: 'grid', gridTemplateColumns: 'minmax(74px, 145px) 1fr', gap: '10px', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 'clamp(0.62rem, 1.8vw, 0.72rem)',
                color: 'rgba(255, 255, 255, 0.55)',
                letterSpacing: '0.03em',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {track.label}
            </span>
            <div
              style={{
                position: 'relative',
                height: '38px',
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              {track.clips.map((clip) => (
                <motion.div
                  key={clip.title}
                  onMouseEnter={() => {
                    playHover();
                    setHoveredClip(clip.title);
                  }}
                  onMouseLeave={() => setHoveredClip(null)}
                  whileHover={{ scaleY: 1.08, filter: 'brightness(1.25)' }}
                  style={{
                    position: 'absolute',
                    top: '4px',
                    bottom: '4px',
                    left: clip.left,
                    width: clip.width,
                    borderRadius: '6px',
                    background: `linear-gradient(135deg, ${track.color}44 0%, ${track.color}22 100%)`,
                    border: `1px solid ${track.color}88`,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 10px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontFamily: 'Outfit, sans-serif',
                      fontWeight: 600,
                      color: '#fff',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {clip.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditingTimeline;
