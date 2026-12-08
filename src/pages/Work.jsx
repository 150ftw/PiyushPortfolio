import React, { useState } from 'react';
import { motion, useMotionValue, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import BookingCTA from '../components/BookingCTA';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const projects = [
    {
        title: "ShowReel '24",
        tags: ["Showreel", "Official"],
        badge: "Official Reel",
        youtubeId: "jKkn2DHdnyE",
        img: "https://img.youtube.com/vi/jKkn2DHdnyE/hqdefault.jpg",
        details: "Official 2024 highlight reel. New Showreel 2026 is arriving soon."
    },
    {
        title: "Hershey's Campaign",
        tags: ["Commercial", "Brand Film"],
        badge: "103K+ Views",
        youtubeId: "BewA-dlkDYI",
        img: "https://img.youtube.com/vi/BewA-dlkDYI/hqdefault.jpg",
        details: "A high-end cinematic commercial focused on color grading and rhythmic pacing to drive brand identity."
    },
    {
        title: "Interview Edit",
        tags: ["Interviews", "Storytelling"],
        youtubeId: "Le3r5oH5Iqo",
        img: "https://img.youtube.com/vi/Le3r5oH5Iqo/hqdefault.jpg",
        details: "Clean, engaging interview cut with narrative pacing, B-roll integration, and crisp audio."
    },
    {
        title: "Podcast Interview",
        tags: ["Interviews", "Podcast"],
        youtubeId: "SGs7MRImLdI",
        img: "https://img.youtube.com/vi/SGs7MRImLdI/hqdefault.jpg",
        details: "Multi-cam podcast-style interview edit optimized for viewer retention and dynamic flow."
    },
    {
        title: "Valorant Montage #1",
        tags: ["Gaming", "Cinematic"],
        youtubeId: "NIKBZrG8YD0",
        img: "https://img.youtube.com/vi/NIKBZrG8YD0/hqdefault.jpg",
        details: "VFX-heavy Valorant montage featuring frame-perfect beat sync and custom transitions."
    },
    {
        title: "Valorant Montage #2",
        tags: ["Gaming", "Cinematic"],
        youtubeId: "k0ARqoex77Y",
        img: "https://img.youtube.com/vi/k0ARqoex77Y/hqdefault.jpg",
        details: "High-energy Valorant edit with kinetic typography, velocity curves, and sound design."
    },
    {
        title: "Valorant Montage #3",
        tags: ["Gaming", "Cinematic"],
        youtubeId: "glKMTGf4RNg",
        img: "https://img.youtube.com/vi/glKMTGf4RNg/hqdefault.jpg",
        details: "Cinematic gaming showcase blending 3D camera movement and atmospheric color grading."
    },
    {
        title: "Valorant Montage #4",
        tags: ["Gaming", "Cinematic"],
        youtubeId: "1tGQLOjP7UA",
        img: "https://img.youtube.com/vi/1tGQLOjP7UA/hqdefault.jpg",
        details: "Fast-paced frag movie engineered for maximum impact and seamless flow."
    },
    {
        title: "Valorant Montage #5",
        tags: ["Gaming", "Cinematic"],
        youtubeId: "dv-v_NIU6Io",
        img: "https://img.youtube.com/vi/dv-v_NIU6Io/hqdefault.jpg",
        details: "Precision-synced montage with custom After Effects compositing and Foley."
    },
    {
        title: "Valorant Montage #6",
        tags: ["Gaming", "Cinematic"],
        youtubeId: "lElOIZrrz60",
        img: "https://img.youtube.com/vi/lElOIZrrz60/hqdefault.jpg",
        details: "Rhythmic Valorant edit featuring stylized transitions and punchy visual effects."
    }
];

const ProjectCard = ({ proj, index, onSelect }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function onMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 4) * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={onMouseMove}
            onClick={() => onSelect(proj)}
            className="senior-glass"
            style={{
                position: 'relative',
                borderRadius: '32px',
                overflow: 'hidden',
                padding: '20px',
                cursor: 'pointer'
            }}
        >
            <motion.div
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            500px circle at ${mouseX}px ${mouseY}px,
                            rgba(133, 77, 255, 0.12),
                            transparent 85%
                        )
                    `,
                }}
                className="absolute inset-0 pointer-events-none"
            />

            <div style={{ overflow: 'hidden', borderRadius: '24px', position: 'relative', aspectRatio: '16/9' }}>
                <img
                    src={proj.img}
                    alt={proj.title}
                    loading="lazy"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                {proj.badge && (
                    <span
                        style={{
                            position: 'absolute',
                            top: '14px',
                            right: '14px',
                            padding: '6px 12px',
                            borderRadius: '999px',
                            background: 'rgba(168, 85, 247, 0.88)',
                            backdropFilter: 'blur(8px)',
                            color: '#fff',
                            fontFamily: 'Outfit, sans-serif',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            boxShadow: '0 0 18px rgba(168, 85, 247, 0.5)',
                            zIndex: 2,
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
                        pointerEvents: 'none',
                    }}
                >
                    <div
                        style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '50%',
                            background: 'rgba(168, 85, 247, 0.9)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 28px rgba(168, 85, 247, 0.55)',
                        }}
                    >
                        <Play size={22} fill="#fff" color="#fff" />
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '24px', padding: '0 10px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '15px' }}>
                    {proj.tags.map(tag => (
                        <span key={tag} className="tag" style={{ margin: 0 }}>
                            {tag}
                        </span>
                    ))}
                </div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '10px', fontFamily: 'Outfit', fontWeight: 800 }}>
                    {proj.title}
                </h3>
                <p style={{ opacity: 0.5, fontSize: '0.95rem', lineHeight: '1.6', maxWidth: '90%' }}>
                    {proj.details}
                </p>
            </div>
        </motion.div>
    );
};

const categories = ['All', 'Showreel', 'Commercial', 'Interviews', 'Gaming'];

const Work = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.tags.includes(activeCategory));

    return (
        <div className="work-page">
            <section className="section-padding" style={{ paddingTop: '180px', background: '#000' }}>
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="section-title" style={{ fontSize: 'clamp(3.5rem, 10vw, 6rem)', marginBottom: '24px' }}>
                            Selected <span className="text-accent">Portfolio</span>
                        </h1>
                        <p style={{ maxWidth: '700px', fontSize: '1.2rem', opacity: 0.7, lineHeight: '1.8' }}>
                            A curation of my most impactful projects across commercial, interview, and gaming industries. Every frame is engineered for visual narrative.
                        </p>

                        <div style={{ marginTop: '20px' }}>
                            <span
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '8px 16px',
                                    borderRadius: '999px',
                                    background: 'rgba(168, 85, 247, 0.12)',
                                    border: '1px solid rgba(168, 85, 247, 0.35)',
                                    color: '#e9d5ff',
                                    fontFamily: 'Outfit, sans-serif',
                                    fontSize: '0.82rem',
                                    fontWeight: 600,
                                    letterSpacing: '0.06em',
                                    textTransform: 'uppercase',
                                }}
                            >
                                New Showreel 2026 Arriving Soon
                            </span>
                        </div>

                        {/* Category Filter Pills */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '36px' }}>
                            {categories.map((cat) => {
                                const isActive = activeCategory === cat;
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setActiveCategory(cat)}
                                        style={{
                                            position: 'relative',
                                            padding: '10px 22px',
                                            borderRadius: '999px',
                                            border: '1px solid rgba(255,255,255,0.14)',
                                            background: 'transparent',
                                            color: isActive ? '#fff' : 'rgba(255,255,255,0.65)',
                                            fontFamily: 'Outfit, sans-serif',
                                            fontWeight: 600,
                                            fontSize: '0.9rem',
                                            cursor: 'pointer',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="workFilterPill"
                                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                                style={{
                                                    position: 'absolute',
                                                    inset: 0,
                                                    background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                                                    borderRadius: '999px',
                                                    zIndex: 0,
                                                }}
                                            />
                                        )}
                                        <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '28px' }}>
                        {filteredProjects.map((proj, i) => (
                            <ProjectCard key={proj.youtubeId} proj={proj} index={i} onSelect={setSelectedProject} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Before / After Color Grading Showcase */}
            <section className="section-padding" style={{ background: '#050507' }}>
                <div className="container">
                    <div style={{ marginBottom: '40px' }}>
                        <span className="tag" style={{ marginBottom: '12px', display: 'inline-block' }}>POST-PRODUCTION</span>
                        <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                            Raw Log to <span className="text-accent">Final Grade</span>
                        </h2>
                        <p style={{ opacity: 0.65, maxWidth: '600px', marginTop: '12px', lineHeight: 1.6 }}>
                            Drag the slider to compare ungraded camera log footage against the final DaVinci Resolve color grade.
                        </p>
                    </div>
                    <BeforeAfterSlider img="/assets/project1.png" />
                </div>
            </section>

            <BookingCTA />

            {/* Theater-Mode Video Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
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
                                <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, letterSpacing: '0.06em', fontSize: '0.95rem', color: '#fff' }}>
                                    {selectedProject.title}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(null)}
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
                            <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#000' }}>
                                <iframe
                                    src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1&rel=0`}
                                    title={selectedProject.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    style={{ width: '100%', height: '100%', border: 'none' }}
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Work;
