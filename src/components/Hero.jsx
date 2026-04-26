import React, { useState, useEffect, useRef } from 'react';
import profile from '../assets/maina.png';
import { useMouse } from '../App';

const ROLES = [
  'FullStack Software Developer',
  'React & Node.js Engineer',
  'UI/UX-Focused Builder',
  'Scalable Systems Architect',
];

function useTypewriter(words, { typeSpeed = 60, deleteSpeed = 35, pauseMs = 1800 } = {}) {
  const [displayed, setDisplayed] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [phase, setPhase] = useState('typing'); // 'typing' | 'pause' | 'deleting'
  const charIdx = useRef(0);

  useEffect(() => {
    let timer;
    if (phase === 'typing') {
      if (charIdx.current < words[wordIdx].length) {
        timer = setTimeout(() => {
          setDisplayed(words[wordIdx].slice(0, charIdx.current + 1));
          charIdx.current += 1;
        }, typeSpeed);
      } else {
        timer = setTimeout(() => setPhase('pause'), pauseMs);
      }
    } else if (phase === 'pause') {
      setPhase('deleting');
    } else if (phase === 'deleting') {
      if (charIdx.current > 0) {
        timer = setTimeout(() => {
          charIdx.current -= 1;
          setDisplayed(words[wordIdx].slice(0, charIdx.current));
        }, deleteSpeed);
      } else {
        setWordIdx(i => (i + 1) % words.length);
        setPhase('typing');
      }
    }
    return () => clearTimeout(timer);
  }, [phase, displayed, wordIdx, words, typeSpeed, deleteSpeed, pauseMs]);

  return displayed;
}

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const [yearsCount, setYearsCount] = useState(0);
  const mouse = useMouse();

  const typedText = useTypewriter(ROLES);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Animate the years counter once mounted
  useEffect(() => {
    if (!mounted) return;
    let current = 0;
    const target = 2;
    const interval = setInterval(() => {
      current += 1;
      setYearsCount(current);
      if (current >= target) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [mounted]);

  const parallaxX = typeof window !== 'undefined'
    ? (mouse.x / window.innerWidth - 0.5) * 20 : 0;
  const parallaxY = typeof window !== 'undefined'
    ? (mouse.y / window.innerHeight - 0.5) * 12 : 0;

  const fadeIn = (delay) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0)' : 'translateY(24px)',
    transition: `all 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  });

  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '120px 0 80px' }}
    >
      {/* Parallax glows */}
      <div
        className="glow-blob"
        style={{
          width: 700, height: 700, top: -200, left: -200,
          background: 'rgba(0,229,160,0.07)',
          transform: `translate(${parallaxX * 1.5}px, ${parallaxY}px)`,
          transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)',
        }}
      />
      <div
        className="glow-blob"
        style={{
          width: 500, height: 500, bottom: -100, right: -100,
          background: 'rgba(96,239,255,0.05)',
          transform: `translate(${-parallaxX}px, ${-parallaxY * 0.5}px)`,
          transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left copy ── */}
          <div>
            <h1
              className="section-title mb-6"
              style={{ fontSize: 'clamp(52px,6.5vw,92px)', ...fadeIn(250) }}
            >
              Building<br />
              <span className="outline-text">Digital</span>{' '}
              <span className="text-gradient">Futures.</span>
            </h1>

            {/* Body */}
            <div className="section-subtitle max-w-xl mb-11 flex items-center gap-1 min-h-[1.78em]" style={fadeIn(400)}>
              <span className="text-ink-muted">{typedText}</span>
              <span className="typewriter-cursor">|</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-14" style={fadeIn(540)}>
              <a href="#projects" className="btn-primary">
                View My Work
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="#contact" className="btn-ghost">Get In Touch</a>
            </div>

            {/* Social row */}
            <div className="flex items-center gap-6" style={{ ...fadeIn(680), opacity: mounted ? 0.99 : 0 }}>
              <span className="font-mono-custom text-ink-faint" style={{ fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase' }}>
                Connect
              </span>
              <div className="ruled-line" style={{ width: 32, flexShrink: 0 }} />
              <div className="flex gap-6">
                {[
                  { label: 'GitHub',   href: 'https://github.com/mainkhalid' },
                  { label: 'LinkedIn', href: 'https://linkedin.com/in/mainkhalid' },
                  { label: 'X',        href: 'https://x.com/mainkhalid' },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-custom text-ink-muted hover:text-accent transition-colors"
                    style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right portrait ── */}
          <div
            className="relative hidden lg:block"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateX(0)' : 'translateX(32px)',
              transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s',
            }}
          >
            {/* Offset accent frame */}
            <div
              style={{
                position: 'absolute', inset: 0,
                border: '1px solid rgba(0,229,160,0.2)', borderRadius: 12,
                transform: 'translate(12px, 12px)', pointerEvents: 'none',
              }}
            />

            {/* Portrait card */}
            <div
              className="relative rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              onMouseEnter={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1.04)'; }}
              onMouseLeave={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}
            >
              <img
                src={profile}
                alt="Maina Cyrus — Software Engineer"
                className="w-full object-cover block"
                style={{ aspectRatio: '4/5', transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}
              />
              <div
                style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(7,10,14,0.88) 0%, transparent 45%)',
                }}
              />
              {/* Name tag */}
              <div style={{ position: 'absolute', bottom: 28, left: 28, right: 28 }}>
                <p className="font-display font-bold text-ink" style={{ fontSize: 22, marginBottom: 4 }}>
                  Maina Cyrus
                </p>
                <p className="font-mono-custom text-ink-faint" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                  Software Developer
                </p>
              </div>
            </div>

            {/* Floating years stat */}
            <div
              className="glass absolute rounded-lg"
              style={{ top: 28, right: -20, padding: '16px 22px', border: '1px solid rgba(0,229,160,0.2)' }}
            >
              <p className="font-display font-bold text-ink" style={{ fontSize: 36, lineHeight: 1, marginBottom: 6 }}>
                {yearsCount}+
              </p>
              <p className="font-mono-custom text-ink-faint" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Yrs Active
              </p>
            </div>

            {/* Floating projects stat */}
            <div
              className="glass absolute rounded-lg"
              style={{ bottom: 140, left: -20, padding: '14px 20px', border: '1px solid rgba(96,239,255,0.2)' }}
            >
              <p className="font-display font-bold" style={{ fontSize: 28, lineHeight: 1, marginBottom: 4, color: '#60efff' }}>
              20+
              </p>
              <p className="font-mono-custom text-ink-faint" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Projects
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll caret */}
      <div
        className="scroll-caret"
        style={{ opacity: mounted ? 0.5 : 0, transition: 'opacity 1s 1.2s' }}
      >
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span className="font-mono-custom text-ink-faint" style={{ fontSize: 8, letterSpacing: '0.25em', textTransform: 'uppercase' }}>
          Scroll
        </span>
      </div>
    </section>
  );
};

export default Hero;