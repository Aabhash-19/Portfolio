import React, { useState } from 'react';
import { FileText, Download, ExternalLink, Eye, Award, GraduationCap, Code, CheckCircle2, UserCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>('pdf');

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
            Preview or download my complete resume detailing my AI/ML & full-stack development experience, technical skills, projects, and credentials.
          </p>
        </div>

        {/* Control Toolbar */}
        <div 
          className="glass-panel" 
          style={{ 
            padding: '1.25rem 2rem', 
            borderRadius: 'var(--radius-lg)', 
            marginBottom: '2.5rem', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            flexWrap: 'wrap',
            gap: '1.25rem'
          }}
        >
          {/* View Mode Switcher */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0, 0, 0, 0.25)', padding: '0.35rem', borderRadius: 'var(--radius-full)' }}>
            <button
              onClick={() => setViewMode('pdf')}
              style={{
                background: viewMode === 'pdf' ? 'var(--gradient-primary)' : 'transparent',
                color: viewMode === 'pdf' ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all var(--transition-smooth)'
              }}
            >
              <Eye size={16} />
              PDF Viewer
            </button>

            <button
              onClick={() => setViewMode('summary')}
              style={{
                background: viewMode === 'summary' ? 'var(--gradient-primary)' : 'transparent',
                color: viewMode === 'summary' ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all var(--transition-smooth)'
              }}
            >
              <UserCheck size={16} />
              Digital Summary
            </button>
          </div>

          {/* Quick Download & External Links */}
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <a
              href="/Aabhash_Rahut_Resume.pdf"
              download="Aabhash_Rahut_Resume.pdf"
              className="btn btn-primary"
              style={{ padding: '0.65rem 1.4rem', fontSize: '0.9rem' }}
            >
              <Download size={16} />
              Download PDF
            </a>

            <a
              href="/Aabhash_Rahut_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.65rem 1.4rem', fontSize: '0.9rem' }}
            >
              <ExternalLink size={16} />
              Open Fullscreen
            </a>
          </div>
        </div>

        {/* View Mode Contents */}
        {viewMode === 'pdf' ? (
          /* PDF Viewer Embed Panel */
          <div 
            className="glass-panel" 
            style={{ 
              borderRadius: 'var(--radius-lg)', 
              overflow: 'hidden', 
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--glass-border)',
              background: '#0d121f'
            }}
          >
            <div 
              style={{ 
                padding: '0.8rem 1.5rem', 
                background: 'rgba(255, 255, 255, 0.03)', 
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                Aabhash_Rahut_Resume.pdf (Verified Document)
              </div>
              <a 
                href="/Aabhash_Rahut_Resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ fontSize: '0.82rem', color: 'var(--accent-cyan)', textDecoration: 'none' }}
              >
                Having trouble viewing? Click here
              </a>
            </div>

            <div style={{ width: '100%', height: '800px', position: 'relative' }}>
              <iframe
                src="/Aabhash_Rahut_Resume.pdf#toolbar=0&navpanes=0&scrollbar=1"
                title="Aabhash Rahut Resume PDF"
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none'
                }}
              />
            </div>
          </div>
        ) : (
          /* Digital Summary View Panel */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Professional Overview Card */}
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <UserCheck color="var(--accent-cyan)" size={22} />
                Professional Summary
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1.02rem' }}>
                AI/ML-focused Computer Science undergraduate skilled in Python, SQL, Machine Learning, Deep Learning, Computer Vision, and Full-Stack development. Experienced in building Flask & Next.js-based AI applications, vector recommendation systems, image classification models, and optimized PyTorch workflows for Apple Silicon.
              </p>
            </div>

            {/* Education & Certifications Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }} className="resume-grid">
              
              {/* Education Card */}
              <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <GraduationCap color="var(--accent-emerald)" size={22} />
                  Education
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ borderLeft: '3px solid var(--accent-emerald)', paddingLeft: '1rem' }}>
                    <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                      VIT Bhopal University
                    </div>
                    <div style={{ color: 'var(--accent-cyan)', fontSize: '0.9rem', fontWeight: 600 }}>
                      B.Tech in Computer Science & Engineering (AI/ML)
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                      Sept 2023 – Jan 2027 • <strong style={{ color: '#10b981' }}>GPA: 8.21</strong>
                    </div>
                  </div>

                  <div style={{ borderLeft: '3px solid var(--glass-border)', paddingLeft: '1rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      Griffins International School (GIS)
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      Class 12 Boards (CBSE) • Score: <strong>87.6%</strong>
                    </div>
                  </div>

                  <div style={{ borderLeft: '3px solid var(--glass-border)', paddingLeft: '1rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      Delhi Public School (DPSJ)
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      Class 10 Boards (CBSE) • Score: <strong>94%</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications Card */}
              <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Award color="#f59e0b" size={22} />
                  Top Credentials
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {PORTFOLIO_DATA.certifications.slice(0, 3).map((cert) => (
                    <div key={cert.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                      <CheckCircle2 color="#10b981" size={18} style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.98rem' }}>
                          {cert.title}
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                          Issued by {cert.issuer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

      <style>{`
        @media (max-width: 868px) {
          .resume-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
