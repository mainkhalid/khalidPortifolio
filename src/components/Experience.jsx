import React from 'react';
import { Reveal } from '../App';
import { EXPERIENCES } from '../constants';

const Experience = () => {
  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div
        className="glow-blob"
        style={{ width: 600, height: 600, top: 0, left: -200, background: 'rgba(0,229,160,0.04)' }}
      />
      <div className="grid-overlay" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        <Reveal>
          <p className="section-eyebrow">Career History</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-title mb-16">
            Work <span className="outline-text">Experience</span>
          </h2>
        </Reveal>

        <div className="relative" style={{ paddingLeft: 40 }}>
          <div className="timeline-spine" />

          {EXPERIENCES.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 120}>
              <div
                className="relative"
                style={{ marginBottom: i < EXPERIENCES.length - 1 ? 52 : 0 }}
              >
                <div className="timeline-node" />
                <div className="timeline-connector" />

                <div
                  className="glass rounded-lg transition-all duration-300"
                  style={{ padding: '28px 32px', cursor: 'default' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(0,229,160,0.25)';
                    e.currentTarget.style.background = 'rgba(0,229,160,0.025)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.background = 'rgba(13,17,23,0.7)';
                  }}
                >
                  <div className="flex justify-between items-start flex-wrap gap-4 mb-5">
                    <div>
                      {/* Role title — gradient accent */}
                      <h3
                        style={{
                          fontSize: 22,
                          letterSpacing: '-0.02em',
                          marginBottom: 6,
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          background: 'linear-gradient(135deg, #00e5a0 0%, #60efff 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {exp.role}
                      </h3>
                      {/* Company — brighter than before */}
                      <p
                        className="font-mono-custom"
                        style={{
                          fontSize: 11,
                          letterSpacing: '0.06em',
                          color: 'rgba(238,242,247,0.65)',
                        }}
                      >
                        {exp.company}
                      </p>
                    </div>

                    <span
                      className="font-mono-custom"
                      style={{
                        fontSize: 10,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'var(--accent)',
                        background: 'rgba(0,229,160,0.1)',
                        border: '1px solid rgba(0,229,160,0.2)',
                        borderRadius: 3,
                        padding: '5px 12px',
                        flexShrink: 0,
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <div className="ruled-line mb-5" />

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {exp.description.map((point, j) => (
                      <li key={j} className="flex items-baseline gap-3">
                        <span
                          style={{
                            width: 4, height: 4, borderRadius: '50%',
                            background: 'var(--accent)', opacity: 0.7,
                            flexShrink: 0, marginTop: 7,
                          }}
                        />
                        {/* Body copy — lifted from 0.5 to 0.82 opacity */}
                        <span
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 14,
                            lineHeight: 1.75,
                            color: 'rgba(238,242,247,0.82)',
                            fontWeight: 300,
                            fontStyle: 'italic',
                          }}
                        >
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;