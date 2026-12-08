import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform, useVelocity, useSpring, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import CountUp from '../components/CountUp';
import EditingTimeline from '../components/EditingTimeline';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import AudioSpectrum from '../components/AudioSpectrum';
import EditingProcessStepper from '../components/EditingProcessStepper';
import RetentionGraph from '../components/RetentionGraph';
import TiltCard from '../components/TiltCard';
import { playClick, playHover } from '../utils/sfx';

const Beams = lazy(() => import('../components/Beams'));

const fadeInUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(15px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  }
};

const maskReveal = {
  hidden: { y: '100%', skewY: 10 },
  visible: { y: 0, skewY: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const MaskText = ({ children, className = '' }) => (
  <span className={`mask-container ${className}`}>
    <motion.span
      className="mask-text"
      variants={maskReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10%' }}
    >
      {children}
    </motion.span>
  </span>
);

const Home = ({ isMobile }) => {
  const marqueeRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState(null);

  // Scroll-velocity skew for Marquee
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 350 });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-8, 8]);
  
  // ---- WORK SECTION: pixel-accurate horizontal scroll ----
  const workSectionRef  = useRef(null);
  const workContentRef  = useRef(null);
  const [workTranslate, setWorkTranslate] = React.useState(0);

  const { scrollYProgress: workProgress } = useScroll({
    target: workSectionRef,
    offset: ['start start', 'end end']
  });

  useEffect(() => {
    const measure = () => {
      if (workContentRef.current) {
        const totalW  = workContentRef.current.scrollWidth;
        const viewW   = window.innerWidth;
        setWorkTranslate(-(totalW - viewW));
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const xMotion = useTransform(workProgress, [0, 1], [0, workTranslate]);
  const workOpacity = useTransform(workProgress, [0.9, 1], [1, 0]);
  const albumTextX  = useTransform(workProgress, [0, 1], ['-5%', '5%']);

  const expertiseSectionRef = useRef(null);

  const expertiseItems = [
    { 
      title: 'SHORT-FORM',    
      desc: 'Viral-ready Reels and Shorts optimized for maximum retention.',
      points: ['First 3-second hook strategy', 'Sync-heavy transitions', 'High-retention captions', 'Trending audio integration']
    },
    { 
      title: 'YOUTUBE',       
      desc: 'Advanced storytelling and dynamic pacing for scaling channels.',
      points: ['Narrative arc structuring', 'Engaging B-Roll selection', 'Pattern interrupt techniques', 'Sound design & Foley']
    },
    { 
      title: 'COLOR GRADING', 
      desc: 'High-end cinematic colour palettes crafted in DaVinci Resolve.',
      points: ['Custom LUT development', 'Skin tone correction', 'Shot matching & consistency', 'Atmospheric mood setting']
    },
    { 
      title: 'MOTION GRAPHICS', 
      desc: 'Kinetic typography and custom After Effects VFX sequences.',
      points: ['2D/3D Kinetic Typography', 'Logo & UI animations', 'Seamless VFX compositing', 'Brand-aligned visual assets']
    },
  ];

  const projects = [
    { title: "ShowReel '24",       tags: ['Showreel', 'Official'],    badge: 'Official Reel', youtubeId: 'jKkn2DHdnyE', img: 'https://img.youtube.com/vi/jKkn2DHdnyE/hqdefault.jpg', offset: '-6vh', rot: -2.5 },
    { title: "Hershey's Campaign", tags: ['Commercial', 'Brand Film'],badge: '103K+ Views',   youtubeId: 'BewA-dlkDYI', img: 'https://img.youtube.com/vi/BewA-dlkDYI/hqdefault.jpg', offset: '5vh',  rot: 2 },
    { title: 'Interview Edit',     tags: ['Interviews', 'Storytelling'], youtubeId: 'Le3r5oH5Iqo', img: 'https://img.youtube.com/vi/Le3r5oH5Iqo/hqdefault.jpg', offset: '-4vh', rot: -1.5 },
    { title: 'Podcast Interview',  tags: ['Interviews', 'Podcast'],   youtubeId: 'SGs7MRImLdI', img: 'https://img.youtube.com/vi/SGs7MRImLdI/hqdefault.jpg', offset: '6vh',  rot: 2.5 },
    { title: 'Valorant Montage #1',tags: ['Gaming', 'Cinematic'],     youtubeId: 'NIKBZrG8YD0', img: 'https://img.youtube.com/vi/NIKBZrG8YD0/hqdefault.jpg', offset: '-5vh', rot: -2 },
    { title: 'Valorant Montage #2',tags: ['Gaming', 'Cinematic'],     youtubeId: 'k0ARqoex77Y', img: 'https://img.youtube.com/vi/k0ARqoex77Y/hqdefault.jpg', offset: '4vh',  rot: 1.5 },
    { title: 'Valorant Montage #3',tags: ['Gaming', 'Cinematic'],     youtubeId: 'glKMTGf4RNg', img: 'https://img.youtube.com/vi/glKMTGf4RNg/hqdefault.jpg', offset: '-7vh', rot: -2.5 },
    { title: 'Valorant Montage #4',tags: ['Gaming', 'Cinematic'],     youtubeId: '1tGQLOjP7UA', img: 'https://img.youtube.com/vi/1tGQLOjP7UA/hqdefault.jpg', offset: '5vh',  rot: 2 },
    { title: 'Valorant Montage #5',tags: ['Gaming', 'Cinematic'],     youtubeId: 'dv-v_NIU6Io', img: 'https://img.youtube.com/vi/dv-v_NIU6Io/hqdefault.jpg', offset: '-3vh', rot: -1.5 },
    { title: 'Valorant Montage #6',tags: ['Gaming', 'Cinematic'],     youtubeId: 'lElOIZrrz60', img: 'https://img.youtube.com/vi/lElOIZrrz60/hqdefault.jpg', offset: '6vh',  rot: 2.5 },
  ];

  // Marquee items duplicated for seamless loop
  const marqueeItems = ["Hershey's", "✦", "Premiere Pro", "✦", "After Effects", "✦", "DaVinci Resolve", "✦", "Commercials", "✦", "Valorant Montages", "✦", "Interviews", "✦", "Sound Design", "✦"];
  const duplicatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero" id="home">
        {/* Subtle Animated Reel Backdrop */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.07, 1], x: ['0%', '-1.5%', '0%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            backgroundImage: 'url(/assets/project3.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.14,
            filter: 'saturate(1.2) contrast(1.1)',
          }}
        />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
          <Suspense fallback={null}>
            <Beams beamWidth={3} beamHeight={30} beamNumber={20} lightColor="#ffffff" speed={2} noiseIntensity={1.75} scale={0.2} rotation={30} />
          </Suspense>
        </div>
        <div className="container hero-content" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="hero-title" style={{ display: 'flex', flexDirection: 'column' }}>
            <MaskText>LET'S CREATE</MaskText>
            <MaskText>VIDEOS PEOPLE</MaskText>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
              <MaskText>ACTUALLY </MaskText>
              <MaskText className="text-accent">WATCH</MaskText>
            </div>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginTop: '32px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}
          >
            <motion.button
              type="button"
              data-cursor="PLAY"
              onClick={() => {
                playClick();
                setActiveVideo({ title: "ShowReel '24", youtubeId: 'jKkn2DHdnyE' });
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 28px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.2)',
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 700,
                fontSize: '0.95rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                boxShadow: '0 0 32px rgba(168, 85, 247, 0.45)',
              }}
            >
              <Play size={16} fill="#fff" />
              Watch ShowReel '24
              <AudioSpectrum color="#fff" height={14} />
            </motion.button>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(168, 85, 247, 0.35)',
                color: 'rgba(255, 255, 255, 0.85)',
                fontFamily: 'Outfit, sans-serif',
                fontSize: '0.82rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 8px #a855f7' }} />
              New Showreel 2026 Arriving Soon
            </span>
          </motion.div>

          <motion.div className="hero-stats" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div className="stat-item" variants={fadeInUp} whileHover={{ y: -5 }}>
              <span className="stat-value"><CountUp to={10} /></span>
              <span className="stat-label">Selected<br />Projects</span>
            </motion.div>
            <motion.div className="stat-item" variants={fadeInUp} whileHover={{ y: -5 }}>
              <span className="stat-value"><CountUp to={104} suffix="K+" /></span>
              <span className="stat-label">Views<br />Generated</span>
            </motion.div>
            <motion.div className="stat-item" variants={fadeInUp} whileHover={{ y: -5 }}>
              <span className="stat-value"><CountUp to={70} suffix="%+" /></span>
              <span className="stat-label">Avg. Audience<br />Retention</span>
            </motion.div>
            <motion.div className="stat-item" variants={fadeInUp} whileHover={{ y: -5 }}>
              <span className="stat-value"><CountUp to={100} suffix="%" /></span>
              <span className="stat-label">Client<br />Satisfaction</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Theater-Mode Video Modal ── */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'rgba(0, 0, 0, 0.88)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '960px',
                background: '#0a0a0c',
                border: '1px solid rgba(168, 85, 247, 0.35)',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 24px 80px rgba(168, 85, 247, 0.25)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, letterSpacing: '0.08em', fontSize: '0.9rem', color: '#fff' }}>
                  {activeVideo.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: 'none',
                    color: '#fff',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={18} />
                </button>
              </div>
              <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#000', overflow: 'hidden' }}>
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Marquee ── */}
      <motion.div 
        className="marquee-container" 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        viewport={{ once: true }}
      >
        <motion.div className="marquee-content" style={{ skewX: marqueeSkew }}>
          {duplicatedItems.map((item, i) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Selected Work ── */}
      <section ref={workSectionRef} className="horizontal-scroll-section" id="work" style={{ height: isMobile ? 'auto' : '600vh' }}>
        {isMobile ? (
          <div style={{ padding: '80px 20px' }}>
            <h2 className="section-title" style={{ marginBottom: '50px' }}>
              <MaskText>Selected</MaskText><br />
              <MaskText className="text-accent">Work</MaskText>
            </h2>
            {projects.map((proj, i) => (
              <motion.div
                key={proj.youtubeId}
                onClick={() => {
                  playClick();
                  setActiveVideo(proj);
                }}
                className="project-card"
                style={{
                  display: 'block',
                  marginBottom: '28px',
                  cursor: 'pointer',
                  padding: '12px',
                  borderRadius: '22px',
                  background: 'rgba(12, 12, 16, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="project-img-wrapper" style={{ aspectRatio: '16 / 9', borderRadius: '14px', overflow: 'hidden', position: 'relative' }}>
                  <img src={proj.img} alt={proj.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {proj.badge && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(168, 85, 247, 0.9)',
                        color: '#fff',
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {proj.badge}
                    </span>
                  )}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(0, 0, 0, 0.25)',
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: 'rgba(168, 85, 247, 0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 22px rgba(168, 85, 247, 0.6)',
                      }}
                    >
                      <Play size={18} fill="#fff" color="#fff" />
                    </div>
                  </div>
                </div>
                <div className="project-info" style={{ marginTop: '14px', padding: '0 4px' }}>
                  <h3 className="project-title" style={{ fontSize: '1.25rem' }}>{proj.title}</h3>
                  <div className="project-tags">{proj.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div className="sticky-wrapper" style={{ opacity: workOpacity }}>
            <motion.div className="parallax-bg-text" style={{ x: albumTextX }}>ALBUMS</motion.div>
            <motion.div ref={workContentRef} className="horizontal-content" style={{ x: xMotion, gap: 0 }}>
              <div style={{ minWidth: '45vw', flexShrink: 0 }}>
                <h2 className="section-title" style={{ fontSize: '8vw', lineHeight: 1 }}>
                  <MaskText>Selected</MaskText><br />
                  <MaskText className="text-accent">Work</MaskText>
                </h2>
              </div>
              {projects.map((proj, i) => (
                <motion.div
                  key={proj.youtubeId}
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    setActiveVideo(proj);
                  }}
                  className="project-card"
                  initial={{ rotate: proj.rot }}
                  whileHover={{
                    scale: 1.08,
                    rotate: 0,
                    zIndex: 50,
                    boxShadow: '0 24px 60px rgba(168, 85, 247, 0.45)',
                    borderColor: 'rgba(168, 85, 247, 0.8)',
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  style={{
                    minWidth: '28vw',
                    flexShrink: 0,
                    height: '56vh',
                    marginTop: proj.offset,
                    marginLeft: i === 0 ? 0 : '-6vw',
                    position: 'relative',
                    zIndex: i + 1,
                    cursor: 'pointer',
                    borderRadius: '22px',
                    padding: '12px',
                    background: 'rgba(12, 12, 16, 0.85)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <div className="project-img-wrapper" style={{ height: '78%', borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
                    <img src={proj.img} alt={proj.title} style={{ height: '100%', width: '100%', objectFit: 'cover' }} />
                    {proj.badge && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          padding: '5px 11px',
                          borderRadius: '999px',
                          background: 'rgba(168, 85, 247, 0.88)',
                          backdropFilter: 'blur(8px)',
                          color: '#fff',
                          fontFamily: 'Outfit, sans-serif',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          boxShadow: '0 0 16px rgba(168, 85, 247, 0.5)',
                        }}
                      >
                        {proj.badge}
                      </span>
                    )}
                    <div className="play-hint" />
                  </div>
                  <div className="project-info" style={{ marginTop: '14px', padding: '0 6px' }}>
                    <h3 className="project-title" style={{ fontSize: '1.3rem' }}>{proj.title}</h3>
                    <div className="project-tags">{proj.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </section>

      {/* ── Expertise ── */}
      <section ref={expertiseSectionRef} className="expertise-section section-padding" id="expertise">
        <div className="container">
          <div style={{ marginBottom: '44px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '30px' }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1 }}>
              <MaskText>Core</MaskText><br />
              <MaskText className="text-accent">Expertise</MaskText>
            </h2>
            <p style={{ maxWidth: '500px', opacity: 0.6, fontSize: '1.1rem' }}>
              Specialized in high-retention post-production workflows that transform viewer attention into brand authority.
            </p>
          </div>

          {/* Tool Stack Strip */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '48px', alignItems: 'center' }}>
            <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', opacity: 0.5, letterSpacing: '0.1em', marginRight: '8px' }}>
              PIPELINE:
            </span>
            {[
              { code: 'Pr', name: 'Premiere Pro', color: '#9999ff' },
              { code: 'Ae', name: 'After Effects', color: '#a855f7' },
              { code: 'Dr', name: 'DaVinci Resolve', color: '#ec4899' },
              { code: 'Au', name: 'Adobe Audition', color: '#10b981' },
              { code: 'Ps', name: 'Photoshop', color: '#38bdf8' },
            ].map((tool) => (
              <div
                key={tool.code}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  fontSize: '0.84rem',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 600,
                }}
              >
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    background: `${tool.color}22`,
                    border: `1px solid ${tool.color}88`,
                    color: tool.color,
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {tool.code}
                </span>
                {tool.name}
              </div>
            ))}
          </div>

          <div className="expertise-grid">
            {expertiseItems.map((item, i) => (
              <TiltCard
                key={i}
                className="senior-glass expertise-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                style={{
                  padding: isMobile ? '28px 22px' : '50px',
                  borderRadius: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                  height: '100%'
                }}
              >
                <div style={{ 
                  width: '50px', 
                  height: '2px', 
                  background: 'var(--accent-purple)',
                  boxShadow: '0 0 15px var(--accent-purple-glow)'
                }} />
                
                <div>
                  <h4 style={{ 
                    color: '#fff', 
                    fontSize: '1.8rem', 
                    marginBottom: '10px', 
                    fontFamily: 'Outfit', 
                    fontWeight: 800,
                    letterSpacing: '1px'
                  }}>
                    {item.title}
                  </h4>
                  <p style={{ opacity: 0.7, fontSize: '1rem', lineHeight: 1.6, marginBottom: '20px' }}>
                    {item.desc}
                  </p>
                </div>

                <div style={{ marginTop: 'auto' }}>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {item.points.map((point, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', opacity: 0.5 }}>
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-purple)' }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Post-Production Breakdown (Timeline + Color Grade) ── */}
      <section className="section-padding" style={{ background: '#050507' }}>
        <div className="container">
          <div style={{ marginBottom: '48px' }}>
            <span className="tag" style={{ marginBottom: '12px', display: 'inline-block' }}>INSIDE THE TIMELINE</span>
            <h2 className="section-title" style={{ fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', lineHeight: 1.05 }}>
              <MaskText>Crafted Frame</MaskText><br />
              <MaskText className="text-accent">By Frame</MaskText>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            <EditingProcessStepper />
            <RetentionGraph />
            <EditingTimeline />
            <div>
              <p style={{ opacity: 0.65, marginBottom: '18px', fontSize: '0.95rem', letterSpacing: '0.04em' }}>
                DRAG TO COMPARE — RAW CAMERA LOG VS. FINAL DAVINCI RESOLVE GRADE
              </p>
              <BeforeAfterSlider img="/assets/project1.png" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
