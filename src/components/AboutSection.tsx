import React from 'react';
import { GraduationCap, Cpu, Code2, Sparkles, Compass, Lightbulb, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const corePillars = [
    {
      icon: Cpu,
      title: 'Multimodal AI & Vector Search',
      description: 'Building custom RAG pipelines with PgVector, Google Gemini Vision, and OpenAI. Experienced in engineering intelligent agentic companions and recommendation systems.'
    },
    {
      icon: Code2,
      title: 'Full-Stack Architecture',
      description: 'Crafting responsive Next.js and React applications powered by TypeScript, Node.js, Prisma ORM, and Supabase. Focused on sub-second render speeds and sleek UI/UX.'
    },
    {
      icon: Compass,
      title: 'Computer Vision & Edge AI',
      description: 'Implementing real-time face landmark tracking (MediaPipe) and hardware-accelerated PyTorch model optimization on Apple Silicon (MPS GPU) for fast edge performance.'
    },
    {
      icon: Sparkles,
      title: 'Industrial & Assistive AI Systems',
      description: 'Engineering real-time assistive vision tools (DivyaDrishti), predictive industrial manufacturing copilots (PaperPilot-AI), and interactive wellness apps (SmilePet).'
    }
  ];

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge badge-indigo" style={{ marginBottom: '1rem' }}>
            <Lightbulb size={14} />
            Background & Mindset
          </div>
          <h2 className="section-title">
            Passionate About Engineering <br />
            <span className="gradient-text">Real-World Software Impact</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A glimpse into my education at VIT Bhopal, engineering philosophy, and focus areas across Artificial Intelligence and Full-Stack Development.
          </p>
        </div>

        {/* Top Info Grid: Bio + Education Card */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2.5rem', marginBottom: '3.5rem' }} className="about-grid">
          
          {/* Bio Narrative */}
          <div className="glass-panel" style={{ padding: '2.25rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Engineering Student & Solution Builder
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              I am an undergraduate Computer Science & Engineering student at <strong style={{ color: 'var(--accent-cyan)' }}>VIT Bhopal</strong> who believes software should be fast, intelligent, and beautifully intuitive. 
              My journey bridges the gap between complex Machine Learning models and sleek user interfaces.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.75rem' }}>
              Whether it's building <strong style={{ color: 'var(--text-primary)' }}>NamiVerse</strong> (an AI Grand Line navigator with pgvector similarity search), <strong style={{ color: 'var(--text-primary)' }}>DivyaDrishti</strong> (real-time AI assistive vision for visually impaired), or <strong style={{ color: 'var(--text-primary)' }}>PaperPilot-AI</strong> (an industrial quality copilot), I take pride in delivering complete, production-ready applications.
            </p>

            {/* Bullet points */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.8rem' }} className="about-bullets">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <CheckCircle2 size={16} color="var(--accent-emerald)" />
                Production AI & RAG Deployments
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <CheckCircle2 size={16} color="var(--accent-emerald)" />
                Next.js & TypeScript Stack
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <CheckCircle2 size={16} color="var(--accent-emerald)" />
                Apple Silicon GPU Acceleration
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <CheckCircle2 size={16} color="var(--accent-emerald)" />
                Clean Code & Responsive UI
              </div>
            </div>
          </div>

          {/* Education Spotlight Card */}
          <div className="glass-panel" style={{ padding: '2.25rem', borderLeft: '4px solid var(--accent-indigo)', display: 'flex', flexDirection: 'column', justifyContent: 'between' }}>
            <div>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(234, 88, 12, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', marginBottom: '1.25rem' }}>
                <GraduationCap size={26} />
              </div>
              <span className="badge badge-indigo" style={{ marginBottom: '0.75rem' }}>Academics</span>
              <h4 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                {PORTFOLIO_DATA.education.institution}
              </h4>
              <p style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                {PORTFOLIO_DATA.education.degree}
              </p>
              
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: 0 }}>
                {PORTFOLIO_DATA.education.highlights.map((item, idx) => (
                  <li key={idx} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-cyan)', marginTop: '8px', flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span>Status: Active Undergrad</span>
              <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Expected Graduation 2027</span>
            </div>
          </div>

        </div>

        {/* Bottom 4 Core Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }} className="pillars-grid">
          {corePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="glass-card" style={{ padding: '1.75rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(249, 115, 22, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', marginBottom: '1.25rem' }}>
                  <Icon size={22} />
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.6rem', color: 'var(--text-primary)' }}>
                  {pillar.title}
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .about-grid { grid-template-columns: 1fr !important; }
          .pillars-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .pillars-grid { grid-template-columns: 1fr !important; }
          .about-bullets { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
