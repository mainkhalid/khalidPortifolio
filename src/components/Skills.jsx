import React from 'react';
import { Reveal, useInView } from '../App';
import { SKILLS } from '../constants';

const Skills = () => {
  // Track when the grid enters view so bars animate in
  const [gridRef, gridInView] = useInView(0.1);

  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="glow-blob"
        style={{ width: 580, height: 580, bottom: -200, right: -200, background: 'rgba(0,229,160,0.04)' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="max-w-xl mb-16">
          <Reveal>
            <p className="section-eyebrow">Capabilities</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title mb-5">
              Technical <span className="outline-text">Mastery</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="section-subtitle">
              Full-stack fluency across modern tooling — from pixel-precise UIs to
              scalable server architecture.
            </p>
          </Reveal>
        </div>

        {/* Skill cards grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 60}>
              <div
                className="glass rounded-lg p-5 transition-all duration-300"
                data-cursor
                style={{ cursor: 'default' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(0,229,160,0.3)';
                  e.currentTarget.style.background = 'rgba(0,229,160,0.04)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.background = 'rgba(13,17,23,0.7)';
                }}
              >
                {/* Name + level */}
                <div className="flex justify-between items-center mb-3">
                  <span className="font-display font-semibold text-ink" style={{ fontSize: 13 }}>
                    {skill.name}
                  </span>
                  <span className="font-mono-custom text-accent" style={{ fontSize: 11 }}>
                    {skill.level}%
                  </span>
                </div>

                {/* Animated bar */}
                <div className="skill-bar-track">
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: gridInView ? `${skill.level}%` : '0%',
                      transitionDelay: `${i * 80}ms`,
                    }}
                  />
                </div>

                {/* Category */}
                <span className="font-mono-custom text-ink-faint mt-1 block" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                  {skill.category}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;