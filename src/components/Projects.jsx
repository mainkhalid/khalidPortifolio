import React, { useEffect, useRef } from 'react';
import { PROJECTS } from '../constants';

const IconExternal = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const IconGithub = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-28 relative overflow-hidden" ref={sectionRef}>
      <div className="grid-overlay" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="reveal section-eyebrow">Selected Work</p>
            <h2 className="reveal section-title">
              Featured <span className="outline-text">Projects</span>
            </h2>
          </div>
          <a
            href="#"
            className="reveal group flex items-center gap-2 font-mono-custom text-[10px] tracking-[0.18em] uppercase text-ink-muted hover:text-accent transition-colors"
          >
            View Archive
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <article
              key={project.id}
              className="reveal glass rounded-lg overflow-hidden group flex flex-col hover:border-accent transition-all duration-400"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Live badge */}
                {project.links.demo !== '#' && (
                  <div
                    style={{
                      position: 'absolute', top: 12, right: 12,
                      background: 'rgba(0,229,160,0.15)',
                      border: '1px solid rgba(0,229,160,0.4)',
                      borderRadius: 6, padding: '3px 10px',
                      display: 'flex', alignItems: 'center', gap: 6,
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00e5a0', display: 'inline-block', boxShadow: '0 0 6px #00e5a0' }} />
                    <span className="font-mono-custom" style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00e5a0' }}>Live</span>
                  </div>
                )}
                {/* Hover overlay with links */}
                <div className="absolute inset-0 bg-[#070a0e]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div className="flex gap-3">
                    {project.links.demo !== '#' && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary py-2 px-4 text-xs"
                        aria-label="Live demo"
                      >
                        <IconExternal /> Demo
                      </a>
                    )}
                    {project.links.github !== '#' && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost py-2 px-4 text-xs"
                        aria-label="GitHub"
                      >
                        <IconGithub /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="mono-tag">{tag}</span>
                  ))}
                </div>

                <h3 className="font-display font-bold text-lg text-ink mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="section-subtitle text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Footer link */}
                <div className="ruled-line mb-4" />
                <a
                  href={project.links.demo !== '#' ? project.links.demo : project.links.github !== '#' ? project.links.github : undefined}
                  target={project.links.demo !== '#' || project.links.github !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group/link flex items-center gap-2 font-mono-custom text-[10px] tracking-[0.18em] uppercase text-accent"
                  style={{ opacity: project.links.demo === '#' && project.links.github === '#' ? 0.3 : 1, cursor: project.links.demo === '#' && project.links.github === '#' ? 'default' : 'pointer' }}
                >
                  {project.links.demo !== '#' ? 'View Live Site' : project.links.github !== '#' ? 'View Code' : 'Coming Soon'}
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover/link:translate-x-1 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;