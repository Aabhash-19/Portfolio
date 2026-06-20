import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Terminal, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const HeroSection: React.FC = () => {
  const [typingIndex, setTypingIndex] = useState(0);
  const roles = [
    'AI & Multimodal Vision Engineer',
    'Full-Stack Web Developer (Next.js/React)',
    'RAG & Vector Search Architect',
    'Full-Stack AI Software Engineer'
  ];

  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetText = roles[typingIndex % roles.length];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(targetText.substring(0, currentText.length + 1));
        if (currentText === targetText) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setCurrentText(targetText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTypingIndex((prev) => prev + 1);
        }
      }
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, typingIndex]);

  return (
    <section id="hero" className="section-padding" style={{ paddingTop: '8.5rem', minHeight: '92vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3.5rem', alignItems: 'center' }} className="hero-grid">
          
          {/* Left Hero Content */}
          <div>
            {/* Status Pill */}
            <div className="badge badge-glow" style={{ marginBottom: '1.5rem', display: 'inline-flex', padding: '0.45rem 1.1rem', fontSize: '0.85rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 10px #10b981' }} />
              Open for Internships, Full-Time Roles & Freelance AI Work
            </div>

            {/* Main Headline */}
            <h1 style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem' }}>
              Building Intelligent <br />
              <span className="gradient-text">AI Systems & Web Apps</span>
            </h1>

            {/* Typing Subtitle */}
            <div style={{ height: '32px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>
              <Terminal size={22} color="var(--accent-cyan)" />
              <span>{currentText}</span>
              <span style={{ opacity: 0.8 }} className="animate-pulse">|</span>
            </div>

            {/* Description */}
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2.25rem', maxWidth: '620px' }}>
              Hi, I'm <strong style={{ color: 'var(--text-primary)' }}>Aabhash Rahut</strong>—a Computer Science student at <strong style={{ color: 'var(--accent-cyan)' }}>VIT Bhopal</strong>. 
              I design multimodal AI architectures, edge computer vision engines (MediaPipe/PyTorch), vector search applications (pgvector), and modern Next.js/React full-stack web platforms.
            </p>

            {/* CTA Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
              <a href="#projects" className="btn btn-primary" style={{ padding: '0.9rem 2rem' }}>
                View Featured Work
                <ArrowRight size={18} />
              </a>

              <a href="#contact" className="btn btn-secondary">
                <Mail size={18} />
                Get In Touch
              </a>

              <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ borderRadius: '50%', width: '48px', height: '48px', padding: 0 }} aria-label="GitHub Profile">
                <GithubIcon size={20} />
              </a>

              <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ borderRadius: '50%', width: '48px', height: '48px', padding: 0 }} aria-label="LinkedIn Profile">
                <LinkedinIcon size={20} />
              </a>
            </div>

            {/* Quick Stat Pill Highlights */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }} className="hero-stats">
              {PORTFOLIO_DATA.personal.stats.map((stat, idx) => (
                <div key={idx} className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-cyan)', marginBottom: '0.2rem' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Code Terminal / Visual Graphic */}
          <div style={{ position: 'relative' }}>
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <div className="terminal-dot dot-red" />
                  <div className="terminal-dot dot-yellow" />
                  <div className="terminal-dot dot-green" />
                </div>
                <span className="terminal-title">aabhash@vit-bhopal: ~/ai-stack</span>
                <span style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={14} /> ACTIVE
                </span>
              </div>
              <div className="terminal-body">
                <div style={{ color: '#8c7d70', marginBottom: '0.5rem' }}>// Developer Profile initialization</div>
                <div><span style={{ color: '#f43f5e' }}>const</span> <span style={{ color: '#f97316' }}>developer</span> = &#123;</div>
                <div style={{ paddingLeft: '1.2rem' }}><span style={{ color: '#fb923c' }}>name</span>: <span style={{ color: '#34d399' }}>'{PORTFOLIO_DATA.personal.name}'</span>,</div>
                <div style={{ paddingLeft: '1.2rem' }}><span style={{ color: '#fb923c' }}>education</span>: <span style={{ color: '#34d399' }}>'VIT Bhopal CSE'</span>,</div>
                <div style={{ paddingLeft: '1.2rem' }}><span style={{ color: '#fb923c' }}>coreStack</span>: [<span style={{ color: '#fbbf24' }}>'Python'</span>, <span style={{ color: '#fbbf24' }}>'PyTorch'</span>, <span style={{ color: '#fbbf24' }}>'Next.js'</span>, <span style={{ color: '#fbbf24' }}>'TypeScript'</span>],</div>
                <div style={{ paddingLeft: '1.2rem' }}><span style={{ color: '#fb923c' }}>flagshipApps</span>: [<span style={{ color: '#34d399' }}>'NamiVerse'</span>, <span style={{ color: '#34d399' }}>'SmilePet'</span>, <span style={{ color: '#34d399' }}>'PaperPilot-AI'</span>],</div>
                <div style={{ paddingLeft: '1.2rem' }}><span style={{ color: '#fb923c' }}>vectorDB</span>: <span style={{ color: '#f97316' }}>'PgVector Similarity Search'</span></div>
                <div>&#125;;</div>
                <br />
                <div style={{ color: '#8c7d70' }}>// System Execution Log</div>
                <div style={{ color: '#f97316' }}>&gt; Initializing LogPose Vector RAG Engine... <span style={{ color: '#10b981' }}>[OK]</span></div>
                <div style={{ color: '#f97316' }}>&gt; MediaPipe Face Mesh Webcam Listener... <span style={{ color: '#10b981' }}>[READY]</span></div>
                <div style={{ color: '#f97316' }}>&gt; Apple Silicon GPU Acceleration (MPS)... <span style={{ color: '#10b981' }}>[ENABLED]</span></div>
              </div>
            </div>

            {/* Glowing Backdrop Blob */}
            <div
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '260px',
                height: '260px',
                background: 'radial-gradient(circle, rgba(249, 115, 22, 0.28) 0%, rgba(244, 63, 94, 0.18) 50%, transparent 80%)',
                zIndex: -1,
                borderRadius: '50%',
                filter: 'blur(30px)'
              }}
            />
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
};
