import React, { useEffect, useRef, useState } from 'react';
import { Reveal } from '../App';

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Cyrus built our safari booking platform from scratch in record time. The attention to UI detail was exceptional — every page felt intentional. He's the rare developer who thinks like a product designer.",
    name: 'Jane Mwangi',
    title: 'Founder, Jaye Safaris Ltd',
    avatar: 'JM',
    color: '#f59e0b',
    source: 'Direct',
  },
  {
    id: 2,
    quote:
      "The CampusIQ chatbot Cyrus built handles thousands of student queries a day without breaking a sweat. The RAG pipeline he designed is genuinely impressive — fast, accurate, and easy to extend.",
    name: 'Dr. Amina Osei',
    title: 'Head of ICT, University Project',
    avatar: 'AO',
    color: '#60efff',
    source: 'LinkedIn',
  },
  {
    id: 3,
    quote:
      "Working with Cyrus on the SocialGrow backend was a great experience. He designed the Celery task architecture cleanly and delivered on time every sprint. Solid communicator, solid engineer.",
    name: 'Brian Kariuki',
    title: 'Co-founder, SocialGrow AI',
    avatar: 'BK',
    color: '#a78bfa',
    source: 'Direct',
  },
  {
    id: 4,
    quote:
      "Cyrus consistently writes clean, well-structured code. His Node.js APIs were secure out of the box — JWT auth, rate limiting, sanitization. The kind of backend work you rarely need to revisit.",
    name: 'Sarah Njeru',
    title: 'Senior Engineer, Independent Review',
    avatar: 'SN',
    color: '#00e5a0',
    source: 'GitHub',
  },
];

const IconQuote = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ opacity: 0.15 }}>
    <path
      d="M4 20c0-6.627 3.373-12 8-12l2 4c-2.209 0-4 2.686-4 6v2h6v8H4v-8zm16 0c0-6.627 3.373-12 8-12l2 4c-2.209 0-4 2.686-4 6v2h6v8H20v-8z"
      fill="var(--accent)"
    />
  </svg>
);

const SourceBadge = ({ source }) => {
  const map = {
    LinkedIn: { bg: 'rgba(10,102,194,0.15)', border: 'rgba(10,102,194,0.3)', color: '#5aaaf0' },
    GitHub:   { bg: 'rgba(255,255,255,0.07)', border: 'rgba(255,255,255,0.15)', color: 'rgba(238,242,247,0.6)' },
    Direct:   { bg: 'rgba(0,229,160,0.1)',    border: 'rgba(0,229,160,0.25)',   color: 'var(--accent)' },
  };
  const style = map[source] || map.Direct;
  return (
    <span
      className="font-mono-custom"
      style={{
        fontSize: 8,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        padding: '3px 8px',
        borderRadius: 3,
        background: style.bg,
        border: `1px solid ${style.border}`,
        color: style.color,
      }}
    >
      {source}
    </span>
  );
};

const TestimonialCard = ({ testimonial, active }) => (
  <div
    className="glass rounded-xl"
    style={{
      padding: '32px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      borderColor: active ? 'rgba(0,229,160,0.2)' : 'rgba(255,255,255,0.07)',
      transition: 'border-color 0.4s ease, transform 0.4s ease, opacity 0.4s ease',
      transform: active ? 'translateY(0)' : 'translateY(6px)',
      opacity: active ? 1 : 0.45,
      height: '100%',
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <IconQuote />
      <SourceBadge source={testimonial.source} />
    </div>

    {/* Quote body — high contrast */}
    <p
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 15,
        lineHeight: 1.82,
        flex: 1,
        fontWeight: 300,
        fontStyle: 'italic',
        color: 'rgba(238,242,247,0.88)',
      }}
    >
      "{testimonial.quote}"
    </p>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 20,
      }}
    >
      <div
        style={{
          width: 44, height: 44,
          borderRadius: '50%',
          background: `${testimonial.color}18`,
          border: `1.5px solid ${testimonial.color}50`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span
          className="font-display font-bold"
          style={{ fontSize: 12, color: testimonial.color }}
        >
          {testimonial.avatar}
        </span>
      </div>

      <div>
        {/* Name — per-card accent color gradient */}
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 14,
            marginBottom: 3,
            background: `linear-gradient(135deg, ${testimonial.color} 0%, #60efff 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {testimonial.name}
        </p>
        <p
          className="font-mono-custom"
          style={{
            fontSize: 9,
            letterSpacing: '0.12em',
            color: 'rgba(238,242,247,0.55)',
          }}
        >
          {testimonial.title}
        </p>
      </div>
    </div>
  </div>
);

const SocialProof = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused]       = useState(false);
  const intervalRef               = useRef(null);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setActiveIdx(i => (i + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, [paused]);

  const goTo = (idx) => {
    setActiveIdx(idx);
    setPaused(true);
    setTimeout(() => setPaused(false), 10000);
  };

  return (
    <section id="testimonials" className="py-28 relative overflow-hidden">
      <div className="grid-overlay" />
      <div
        className="glow-blob"
        style={{ width: 600, height: 600, bottom: -100, left: -200, background: 'rgba(0,229,160,0.04)' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        <Reveal>
          <p className="section-eyebrow">Social Proof</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-title mb-4">
            What people <span className="text-gradient">say.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 16,
              lineHeight: 1.78,
              color: 'rgba(238,242,247,0.72)',
              fontWeight: 300,
              fontStyle: 'italic',
              maxWidth: 480,
              marginBottom: 64,
            }}
          >
            Feedback from clients and collaborators who've seen the work up close.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} onClick={() => goTo(i)} style={{ cursor: 'pointer' }}>
                <TestimonialCard testimonial={t} active={i === activeIdx} />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 32, justifyContent: 'center' }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  width: i === activeIdx ? 28 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: i === activeIdx ? 'var(--accent)' : 'rgba(255,255,255,0.12)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'width 0.3s ease, background 0.3s ease',
                  padding: 0,
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 20,
              justifyContent: 'center',
              marginTop: 52,
              paddingTop: 40,
              borderTop: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {[
              { label: 'Projects Shipped', value: '20+' },
              { label: 'Happy Clients',    value: '100%' },
              { label: 'Response Time',    value: '< 24h' },
              { label: 'Open Source',      value: 'Active' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="pulse-dot" style={{ width: 5, height: 5 }} />
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 15,
                    background: 'linear-gradient(135deg, var(--accent) 0%, #60efff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {value}
                </span>
                <span
                  className="font-mono-custom"
                  style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(238,242,247,0.5)' }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SocialProof;