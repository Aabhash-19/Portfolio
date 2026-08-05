import React from 'react';
import { ArrowUp, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--glass-border)',
        padding: '3rem 0 2rem 0',
        background: 'rgba(8, 12, 20, 0.6)',
        position: 'relative'
      }}
    >
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          
          {/* Logo Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
              <Terminal size={18} />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.15rem' }} className="gradient-text">
              Aabhash Rahut
            </span>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} aria-label="GitHub Profile">
              <GithubIcon size={20} />
            </a>
            <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} aria-label="LinkedIn Profile">
              <LinkedinIcon size={20} />
            </a>
            <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} style={{ color: 'var(--text-secondary)' }} aria-label="Send Email">
              <Mail size={20} />
            </a>
          </div>

          {/* Scroll Top Button */}
          <button
            onClick={scrollToTop}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
          >
            Back to top
            <ArrowUp size={16} />
          </button>
        </div>

        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Aabhash Rahut. Crafted with React, TypeScript & Bespoke CSS. Built for high performance & recruiters.
        </div>
      </div>
    </footer>
  );
};
