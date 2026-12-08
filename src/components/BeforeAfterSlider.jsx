import React, { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { playClick } from '../utils/sfx';

const LUT_PRESETS = [
  {
    id: 'kodak',
    name: 'Kodak 2383',
    filter: 'contrast(1.16) saturate(1.26) sepia(0.14) brightness(0.98)',
  },
  {
    id: 'teal-orange',
    name: 'Teal & Orange',
    filter: 'contrast(1.2) saturate(1.32) hue-rotate(-8deg)',
  },
  {
    id: 'moody-cyber',
    name: 'Moody Cyber',
    filter: 'contrast(1.26) saturate(1.15) hue-rotate(14deg) brightness(0.92)',
  },
];

const BeforeAfterSlider = ({
  img = '/assets/project1.png',
  beforeLabel = 'RAW LOG FOOTAGE',
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeLut, setActiveLut] = useState(LUT_PRESETS[0]);
  const containerRef = useRef(null);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    updatePosition(e.clientX);
  };

  return (
    <div>
      {/* LUT Preset Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px', alignItems: 'center' }}>
        <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', opacity: 0.55, letterSpacing: '0.08em', marginRight: '6px' }}>
          COLOR LUT:
        </span>
        {LUT_PRESETS.map((lut) => {
          const isActive = activeLut.id === lut.id;
          return (
            <button
              key={lut.id}
              type="button"
              onClick={() => {
                playClick();
                setActiveLut(lut);
              }}
              style={{
                padding: '7px 16px',
                borderRadius: '999px',
                border: isActive ? '1px solid #a855f7' : '1px solid rgba(255,255,255,0.14)',
                background: isActive ? 'rgba(168, 85, 247, 0.22)' : 'rgba(255,255,255,0.03)',
                color: isActive ? '#fff' : 'rgba(255,255,255,0.65)',
                fontFamily: 'Outfit, sans-serif',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {lut.name}
            </button>
          );
        })}
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updatePosition(e.clientX);
        }}
        onPointerMove={handlePointerMove}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: '24px',
          overflow: 'hidden',
          userSelect: 'none',
          touchAction: 'none',
          cursor: 'ew-resize',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)',
        }}
      >
        {/* After (Final Grade with Selected LUT) */}
        <img
          src={img}
          alt={activeLut.name}
          draggable={false}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: activeLut.filter,
            transition: 'filter 0.35s ease',
          }}
        />

        {/* Before (Raw Log) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          }}
        >
          <img
            src={img}
            alt={beforeLabel}
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'saturate(0.62) contrast(0.68) brightness(1.12)',
            }}
          />
        </div>

        {/* Labels */}
        <span
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(8px)',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            fontFamily: 'Outfit, sans-serif',
          }}
        >
          {beforeLabel}
        </span>
        <span
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'rgba(168, 85, 247, 0.85)',
            backdropFilter: 'blur(8px)',
            color: '#fff',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            fontFamily: 'Outfit, sans-serif',
          }}
        >
          LUT: {activeLut.name.toUpperCase()}
        </span>

        {/* Divider Line & Handle */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPos}%`,
            width: '2px',
            background: '#fff',
            boxShadow: '0 0 16px rgba(168, 85, 247, 0.9)',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: '#a855f7',
              border: '2px solid #fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 24px rgba(168, 85, 247, 0.8)',
            }}
          >
            <MoveHorizontal size={18} color="#fff" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
