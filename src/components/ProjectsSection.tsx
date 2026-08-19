import React, { useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'AI / ML', 'Full-Stack', 'Computer Vision'];

  const filteredProjects = filter === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p =>
        Array.isArray(p.category)
          ? (p.category as string[]).includes(filter)
          : p.category === filter
      );

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="badge badge-emerald" style={{ marginBottom: '1rem' }}>
            <Sparkles size={14} />
            Production Applications & Tools
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A showcase of real-world AI applications, full-stack web platforms, and edge computer vision projects engineered for performance and real users.
          </p>
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                background: filter === cat ? 'var(--gradient-primary)' : 'var(--glass-bg)',
                color: filter === cat ? '#ffffff' : 'var(--text-secondary)',
                border: `1px solid ${filter === cat ? 'transparent' : 'var(--glass-border)'}`,
                padding: '0.6rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all var(--transition-smooth)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-secondary)' }}>
            <p style={{ fontSize: '1.1rem' }}>No projects found in this category.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2.5rem' }} className="projects-grid">
            {filteredProjects.map((project: Project) => (
              <div
                key={project.id}
                className="glass-panel"
                style={{
                  padding: '2.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top Card Header */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      {project.badgeText && (
                        <span className="badge badge-glow" style={{ marginBottom: '0.6rem', fontSize: '0.75rem' }}>
                          {project.badgeText}
                        </span>
                      )}
                      <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                        {project.title}
                      </h3>
                    </div>

                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '50%' }}>
                      {(Array.isArray(project.category) ? project.category : [project.category]).map((cat, idx) => (
                        <span key={idx} className="badge badge-indigo" style={{ fontSize: '0.75rem' }}>
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                <p style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '1rem' }}>
                  {project.tagline}
                </p>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {project.description}
                </p>

                {/* Highlights Bullet List */}
                <div style={{ marginBottom: '1.75rem', background: 'rgba(0, 0, 0, 0.2)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Key Architectural Highlights
                  </div>
                  <ul style={{ listStyle: 'none', paddingLeft: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {project.highlights.map((h, i) => (
                      <li key={i} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--accent-emerald)', fontWeight: 'bold' }}>✓</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Card Footer: Tech Badges + Action Buttons */}
              <div>
                {/* Tech Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        color: 'var(--text-secondary)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ padding: '0.6rem 1.25rem', fontSize: '0.88rem' }}
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.88rem' }}
                  >
                    <GithubIcon size={16} />
                    Source Code
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>
        )}

      </div>

      <style>{`
        @media (max-width: 960px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
