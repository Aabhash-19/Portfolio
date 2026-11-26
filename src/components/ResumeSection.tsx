import React from 'react';
import { FileText, Download, ExternalLink, GraduationCap, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="badge badge-indigo" style={{ marginBottom: '1rem' }}>
            <FileText size={14} />
            Curriculum Vitae
          </div>
          <h2 className="section-title">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Interested in my detailed background? Download or view my official resume highlighting my AI/ML engineering skills, project architectures, and academic credentials.
          </p>
        </div>

        {/* Main Resume Showcase Card */}
        <div 
          className="glass-panel" 
          style={{ 
            padding: '3rem 2.5rem', 
            borderRadius: 'var(--radius-lg)', 
            maxWidth: '960px', 
            margin: '0 auto',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Top Banner / Callout */}
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              flexWrap: 'wrap', 
              gap: '2rem',
              borderBottom: '1px solid var(--glass-border)',
              paddingBottom: '2rem',
              marginBottom: '2rem'
            }}
          >
            <div>
              <div className="badge badge-glow" style={{ marginBottom: '0.75rem', fontSize: '0.8rem' }}>
                <Sparkles size={13} />
                Latest Version (Updated 2026)
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                Aabhash Rahut — Resume.pdf
              </h3>
              <p style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.98rem' }}>
                AI/ML Engineer & Full-Stack Developer • VIT Bhopal (GPA 8.28)
              </p>
            </div>

            {/* Action Buttons (Download & View PDF) */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href="/Aabhash_Rahut_Resume.pdf"
                download="Aabhash_Rahut_Resume.pdf"
                className="btn btn-primary"
                style={{ padding: '0.8rem 1.8rem', fontSize: '0.95rem' }}
              >
                <Download size={18} />
                Download Resume (PDF)
              </a>

              <a
                href="/Aabhash_Rahut_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '0.8rem 1.6rem', fontSize: '0.95rem' }}
              >
                <ExternalLink size={18} />
                View Resume (PDF)
              </a>
            </div>
          </div>

          {/* Quick Summary Highlights */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }} className="resume-summary-grid">
            
            {/* Education Highlight */}
            <div style={{ background: 'rgba(0, 0, 0, 0.2)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
                <GraduationCap color="var(--accent-emerald)" size={20} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  Education
                </h4>
              </div>
              <p style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                VIT Bhopal University
              </p>
              <p style={{ color: 'var(--accent-cyan)', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                B.Tech in Computer Science & Engineering (AI/ML)
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                Sept 2023 – Jan 2027 • <strong style={{ color: '#10b981' }}>GPA: 8.28</strong>
              </p>
            </div>

            {/* Certifications Highlight */}
            <div style={{ background: 'rgba(0, 0, 0, 0.2)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
                <Award color="#f59e0b" size={20} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  Key Certifications
                </h4>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {PORTFOLIO_DATA.certifications.slice(0, 2).map((cert) => (
                  <div key={cert.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 color="#10b981" size={15} style={{ flexShrink: 0 }} />
                    <span><strong>{cert.title}</strong> ({cert.issuer})</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .resume-summary-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
