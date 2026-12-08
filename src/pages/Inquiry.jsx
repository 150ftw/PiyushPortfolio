import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const steps = [
  { id: 1, title: 'Lead Capture' },
  { id: 2, title: 'Project Overview' },
  { id: 3, title: 'Goals & Style' },
  { id: 4, title: 'Scope & Budget' }
];

const Inquiry = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', company: '',
    videoType: '', projectBrief: '',
    goal: [], targetAudience: '', references: '', style: '',
    numVideos: '', duration: '', rawFootage: 'No',
    needs: [],
    deadline: '', isUrgent: 'No',
    budget: '', longTerm: 'One-time',
    fileLink: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleMultiSelect = (field, value) => {
    setFormData(prev => {
      const current = prev[field];
      const next = current.includes(value) 
        ? current.filter(v => v !== value) 
        : [...current, value];
      return { ...prev, [field]: next };
    });
  };

  const nextStep = () => {
    setSubmitError('');
    if (currentStep === 1 && (!formData.fullName.trim() || !formData.email.trim())) {
      setSubmitError('Please enter your name and email address before continuing.');
      return;
    }
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };
  const prevStep = () => {
    setSubmitError('');
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');

    const payload = {
      name: formData.fullName,
      email: formData.email,
      'Phone / WhatsApp': formData.phone || 'Not provided',
      'Channel / Brand': formData.company || 'Not provided',
      'Video Type': formData.videoType || estFormat,
      'Estimated Turnaround': turnaroundLabel,
      'Selected Add-ons': estAddons.length ? estAddons.join(', ') : 'None',
      'Project Brief': formData.projectBrief || 'Not provided',
      'Goals': formData.goal.length ? formData.goal.join(', ') : 'Not specified',
      'Target Audience': formData.targetAudience || 'Not specified',
      'Editing Style': formData.style || 'Not specified',
      'References': formData.references || 'None',
      'Number of Videos': formData.numVideos || 'Not specified',
      'Duration': formData.duration || 'Not specified',
      'Raw Footage Ready': formData.rawFootage,
      'Budget Range': formData.budget || 'Not specified',
      'Deadline': formData.deadline || 'Not specified',
      'Urgent Rush': formData.isUrgent,
      'Collaboration Type': formData.longTerm,
      'Project Assets Link': formData.fileLink || 'None',
    };

    const controller = new AbortController();
    const hardTimeout = new Promise((_, reject) =>
      setTimeout(() => {
        controller.abort();
        reject(new Error('TIMEOUT'));
      }, 5000)
    );

    try {
      // Try our Vercel serverless endpoint first
      const apiRes = await Promise.race([
        fetch('/api/send-inquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        }),
        hardTimeout,
      ]);

      if (apiRes.ok) {
        navigate('/thank-you');
        return;
      }

      // Fallback to FormSubmit if serverless key isn't configured yet
      const body = new FormData();
      Object.entries(payload).forEach(([k, v]) => body.append(k, v));
      body.append('_subject', `New Portfolio Inquiry from ${formData.fullName || 'Client'}`);
      body.append('_replyto', formData.email);
      body.append('_template', 'table');

      const fsRes = await Promise.race([
        fetch('https://formsubmit.co/ajax/piyushrawat813@gmail.com', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body,
          signal: controller.signal,
        }),
        hardTimeout,
      ]);

      const data = await Promise.race([fsRes.json().catch(() => ({})), hardTimeout]);
      if (!fsRes.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Failed to send inquiry.');
      }

      navigate('/thank-you');
    } catch (err) {
      setSubmitError(
        err?.message === 'TIMEOUT' || err?.name === 'AbortError'
          ? 'Email server timed out. Please send directly via Email App or WhatsApp below:'
          : 'Could not send automatically right now. Please send directly via Email App or WhatsApp below:'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = (currentStep / steps.length) * 100;

  // Interactive Turnaround & Scope Estimator state
  const [estFormat, setEstFormat] = useState('YouTube Long-Form');
  const [estRush, setEstRush] = useState(false);
  const [estAddons, setEstAddons] = useState(['Color Grading']);

  const formatMeta = {
    'Shorts / Reels': { days: 1, scope: 'Hook-first pacing, captions & sound design' },
    'YouTube Long-Form': { days: 3, scope: 'Story arc, B-roll, pattern interrupts & mix' },
    'Commercial / Brand Film': { days: 4, scope: 'Cinematic grade, Foley & brand polish' },
    'Gaming Montage': { days: 3, scope: 'Beat sync, speed ramps, 3D cam & VFX' },
  };

  const baseDays = formatMeta[estFormat]?.days || 3;
  const addonDays = estAddons.includes('Motion Graphics / VFX') ? 1 : 0;
  const totalDays = Math.max(1, estRush ? Math.ceil((baseDays + addonDays) / 2) : baseDays + addonDays);
  const turnaroundLabel = estRush ? `${totalDays * 24}h Rush` : `${totalDays}–${totalDays + 1} Days`;

  const toggleEstAddon = (addon) => {
    setEstAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  return (
    <div className="inquiry-page" style={{ minHeight: '100vh', background: '#000', paddingTop: '150px', paddingBottom: '100px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>

        {/* Interactive Turnaround & Scope Estimator */}
        <motion.div
          className="senior-glass"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: '28px 32px',
            borderRadius: '24px',
            marginBottom: '36px',
            border: '1px solid rgba(168, 85, 247, 0.25)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
            <div>
              <span style={{ fontFamily: 'monospace', fontSize: '0.74rem', color: '#a855f7', letterSpacing: '0.1em' }}>
                QUICK ESTIMATOR
              </span>
              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.3rem', fontWeight: 800, margin: '4px 0 0' }}>
                Turnaround &amp; Scope Planner
              </h3>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', opacity: 0.55, display: 'block' }}>EST. TURNAROUND</span>
              <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.3rem', fontWeight: 800, color: '#e9d5ff' }}>
                {turnaroundLabel}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
            {Object.keys(formatMeta).map((fmt) => {
              const active = estFormat === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => {
                    setEstFormat(fmt);
                    setFormData((p) => ({ ...p, videoType: fmt }));
                  }}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '999px',
                    border: active ? '1px solid #a855f7' : '1px solid rgba(255,255,255,0.14)',
                    background: active ? 'rgba(168, 85, 247, 0.22)' : 'transparent',
                    color: active ? '#fff' : 'rgba(255,255,255,0.68)',
                    fontSize: '0.82rem',
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {fmt}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['Color Grading', 'Motion Graphics / VFX'].map((addon) => {
                const active = estAddons.includes(addon);
                return (
                  <button
                    key={addon}
                    type="button"
                    onClick={() => toggleEstAddon(addon)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: active ? '1px solid rgba(168, 85, 247, 0.6)' : '1px solid rgba(255,255,255,0.1)',
                      background: active ? 'rgba(168, 85, 247, 0.14)' : 'rgba(255,255,255,0.02)',
                      color: active ? '#e9d5ff' : 'rgba(255,255,255,0.55)',
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                    }}
                  >
                    + {addon}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  const next = !estRush;
                  setEstRush(next);
                  setFormData((p) => ({ ...p, isUrgent: next ? 'Yes' : 'No' }));
                }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  border: estRush ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.1)',
                  background: estRush ? 'rgba(34, 197, 94, 0.16)' : 'rgba(255,255,255,0.02)',
                  color: estRush ? '#86efac' : 'rgba(255,255,255,0.55)',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                ⚡ 24–48h Rush Delivery
              </button>
            </div>
            <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>
              {formatMeta[estFormat].scope}
            </span>
          </div>
        </motion.div>
        
        {/* Progress Section */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <span className="text-tracking-wide" style={{ fontSize: '0.8rem', opacity: 0.5 }}>Step {currentStep} of 4</span>
            <span className="text-tracking-wide" style={{ fontSize: '0.8rem', opacity: 0.8, color: 'var(--accent-purple)' }}>{steps[currentStep-1].title}</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Form Card */}
        <motion.div 
          className="senior-glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ padding: '60px', borderRadius: '32px' }}
        >
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              
              {/* STEP 1: BASIC DETAILS */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 style={{ fontSize: '2rem', marginBottom: '40px', fontFamily: 'Outfit' }}>Let's start with the basics.</h2>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="form-input" placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address (required)</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="form-input" placeholder="john@example.com" required />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="form-group">
                      <label className="form-label">Phone / WhatsApp (Optional)</label>
                      <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} className="form-input" placeholder="+91" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company / Brand Name</label>
                      <input type="text" name="company" value={formData.company} onChange={handleInputChange} className="form-input" placeholder="Acme Inc." />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: PROJECT OVERVIEW */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 style={{ fontSize: '2rem', marginBottom: '40px', fontFamily: 'Outfit' }}>Tell me about the project.</h2>
                  <div className="form-group">
                    <label className="form-label">What type of video do you need?</label>
                    <select name="videoType" value={formData.videoType} onChange={handleInputChange} className="form-select" required>
                      <option value="">Select Type</option>
                      <option value="Reels / Shorts">Reels / Shorts</option>
                      <option value="YouTube Video">YouTube Video</option>
                      <option value="Ad Creative">Ad Creative</option>
                      <option value="Corporate Video">Corporate Video</option>
                      <option value="Podcast Edit">Podcast Edit</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Briefly describe your project</label>
                    <textarea name="projectBrief" value={formData.projectBrief} onChange={handleInputChange} className="form-textarea" placeholder="What's the story we're telling?" required />
                    <p style={{ fontSize: '0.75rem', opacity: 0.4, marginTop: '10px' }}>Limit: 200–300 words</p>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: GOALS & STYLE */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 style={{ fontSize: '2rem', marginBottom: '40px', fontFamily: 'Outfit' }}>Creative Direction.</h2>
                  <div className="form-group">
                    <label className="form-label">What's the goal of this video? (Multi-select)</label>
                    <div className="check-group">
                      {['Increase engagement', 'Drive sales', 'Brand awareness', 'Education', 'Content growth'].map(g => (
                        <div key={g} className={`check-item ${formData.goal.includes(g) ? 'active' : ''}`} onClick={() => toggleMultiSelect('goal', g)}>{g}</div>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred editing style</label>
                    <select name="style" value={formData.style} onChange={handleInputChange} className="form-select">
                      <option value="">Select Style</option>
                      <option value="Fast-paced / Viral">Fast-paced / Viral</option>
                      <option value="Cinematic">Cinematic</option>
                      <option value="Minimal / Clean">Minimal / Clean</option>
                      <option value="Storytelling">Storytelling</option>
                      <option value="Open to suggestions">Open to suggestions</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reference Videos (URLs)</label>
                    <input type="text" name="references" value={formData.references} onChange={handleInputChange} className="form-input" placeholder="YouTube or Drive links" />
                  </div>
                </motion.div>
              )}

              {/* STEP 4: SCOPE & BUDGET */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 style={{ fontSize: '2rem', marginBottom: '40px', fontFamily: 'Outfit' }}>Budget & Timeline.</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="form-group">
                      <label className="form-label">Budget range</label>
                      <select name="budget" value={formData.budget} onChange={handleInputChange} className="form-select" required>
                        <option value="">Select Range</option>
                        <option value="₹5k–₹10k">₹5k – ₹10k</option>
                        <option value="₹10k–₹25k">₹10k – ₹25k</option>
                        <option value="₹25k–₹50k">₹25k – ₹50k</option>
                        <option value="₹50k+">₹50k+</option>
                        <option value="Not sure">Not sure</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Deadline</label>
                      <input type="date" name="deadline" value={formData.deadline} onChange={handleInputChange} className="form-input" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Is this a long-term potential?</label>
                    <div className="check-group">
                      {['One-time', 'Ongoing collaboration'].map(opt => (
                        <div key={opt} className={`check-item ${formData.longTerm === opt ? 'active' : ''}`} onClick={() => setFormData(p => ({ ...p, longTerm: opt }))}>{opt}</div>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Project Assets (Link to Drive/Dropbox)</label>
                    <input type="text" name="fileLink" value={formData.fileLink} onChange={handleInputChange} className="form-input" placeholder="Optional but recommended" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {submitError && (
              <div style={{ marginTop: '20px', padding: '16px 18px', borderRadius: '14px', background: 'rgba(239, 68, 68, 0.14)', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#fca5a5', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span>{submitError}</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={`mailto:piyushrawat813@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${formData.fullName || 'Client'}`)}&body=${encodeURIComponent(`Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nVideo Type: ${formData.videoType || estFormat}\nBudget: ${formData.budget}\nDeadline: ${formData.deadline}\nBrief: ${formData.projectBrief}\nAssets: ${formData.fileLink}`)}`}
                    style={{ padding: '8px 14px', borderRadius: '999px', background: '#a855f7', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '0.82rem' }}
                  >
                    Send via Email App
                  </a>
                  <a
                    href={`https://wa.me/918700040423?text=${encodeURIComponent(`Hi Piyush, I just filled out your inquiry form!\nName: ${formData.fullName}\nType: ${formData.videoType || estFormat}\nBudget: ${formData.budget}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ padding: '8px 14px', borderRadius: '999px', background: '#22c55e', color: '#000', textDecoration: 'none', fontWeight: 700, fontSize: '0.82rem' }}
                  >
                    Send via WhatsApp
                  </a>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '50px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '30px' }}>
              {currentStep > 1 && (
                <button type="button" onClick={prevStep} disabled={isSubmitting} style={{ background: 'transparent', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '15px 30px', borderRadius: '50px', cursor: 'pointer', fontFamily: 'Outfit' }}>
                  Back
                </button>
              )}
              <div style={{ marginLeft: 'auto' }}>
                <motion.button
                  type="button"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.05, boxShadow: '0 0 20px rgba(133, 77, 255, 0.3)' }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  onClick={nextStep}
                  style={{
                    background: 'var(--accent-purple)',
                    color: 'white',
                    border: 'none',
                    padding: '15px 40px',
                    borderRadius: '50px',
                    fontSize: '1rem',
                    fontWeight: 700,
                    fontFamily: 'Outfit',
                    cursor: isSubmitting ? 'wait' : 'pointer',
                    opacity: isSubmitting ? 0.7 : 1,
                  }}
                >
                  {isSubmitting ? 'Sending Inquiry...' : currentStep === 4 ? 'Submit Project Inquiry' : 'Continue'}
                </motion.button>
                {currentStep === 4 && (
                  <p style={{ textAlign: 'right', fontSize: '0.7rem', opacity: 0.4, marginTop: '10px' }}>I typically respond within 24-72 hours.</p>
                )}
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Inquiry;
