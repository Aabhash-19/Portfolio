import React, { useState } from 'react';
import { Code2, Brain, Layers, Wrench, Sparkles, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Brain': return Brain;
      case 'Layers': return Layers;
      case 'Wrench': return Wrench;
      default: return Sparkles;
    }
  };

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="badge badge-glow" style={{ marginBottom: '1rem' }}>
            <Brain size={14} />
            Technical Arsenal
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A comprehensive overview of programming languages, machine learning frameworks, full-stack stacks, and engineering tools I build with.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '3rem',
            flexWrap: 'wrap'
          }}
        >
          {PORTFOLIO_DATA.skillCategories.map((cat, idx) => {
            const Icon = getCategoryIcon(cat.icon);
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                style={{
                  background: isActive ? 'var(--gradient-primary)' : 'var(--glass-bg)',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  border: `1px solid ${isActive ? 'transparent' : 'var(--glass-border)'}`,
                  padding: '0.75rem 1.5rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  cursor: 'pointer',
                  boxShadow: isActive ? 'var(--shadow-glow-indigo)' : 'none',
                  transition: 'all var(--transition-smooth)'
                }}
              >
                <Icon size={18} />
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Active Category Display Grid */}
        <div className="glass-panel" style={{ padding: '2.5rem' }}>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-primary)' }}>
            <Sparkles size={20} color="var(--accent-cyan)" />
            {PORTFOLIO_DATA.skillCategories[activeTab].title} Overview
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }} className="skills-grid">
            {PORTFOLIO_DATA.skillCategories[activeTab].skills.map((skill, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.98rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {skill.name}
                    {skill.highlight && (
                      <span className="badge badge-glow" style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>
                        Primary
                      </span>
                    )}
                  </span>
                </div>

                {/* Progress Bar Track */}
                <div
                  style={{
                    width: '100%',
                    height: '8px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      width: `${skill.level}%`,
                      height: '100%',
                      background: skill.highlight ? 'var(--gradient-primary)' : 'var(--gradient-emerald)',
                      borderRadius: '4px'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Technology Pills Cloud */}
        <div style={{ marginTop: '3.5rem', textAlign: 'center' }}>
          <h4 style={{ fontSize: '1.0rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>
            Core Stack & Tools
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {[
              'Python', 'TypeScript', 'JavaScript', 'PyTorch', 'Next.js', 'React', 'Google Gemini Vision API',
              'PgVector', 'MediaPipe', 'Supabase', 'Prisma ORM', 'Streamlit', 'Vercel', 'Apple MPS GPU', 'Docker', 'Git'
            ].map((tech, idx) => (
              <span
                key={idx}
                className="glass-card"
                style={{
                  padding: '0.5rem 1.1rem',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Check size={14} color="var(--accent-cyan)" />
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; gap: 1.25rem !important; }
        }
      `}</style>
    </section>
  );
};
