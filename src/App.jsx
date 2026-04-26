import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import GitHubHeatmap from './components/GitHubHeatmap';
import SocialProof from './components/SocialProof';
import TechStack from './components/TechStack';


export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return y;
}

export function useMouse() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const h = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);
  return pos;
}

/* ─────────────────────────────────────────
   REVEAL WRAPPER
───────────────────────────────────────── */
export function Reveal({ children, delay = 0, className = '', style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────── */
function Cursor() {
  const mouse = useMouse();
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let raf;
    const animate = () => {
      setTrail(t => ({
        x: t.x + (mouse.x - t.x) * 0.1,
        y: t.y + (mouse.y - t.y) * 0.1,
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [mouse]);

  useEffect(() => {
    const add = () => setHovered(true);
    const rem = () => setHovered(false);
    const update = () => {
      const els = document.querySelectorAll('a, button, [data-cursor]');
      els.forEach(el => {
        el.addEventListener('mouseenter', add);
        el.addEventListener('mouseleave', rem);
      });
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        className="custom-cursor"
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999,
          transform: `translate(${mouse.x - 4}px, ${mouse.y - 4}px)`,
          width: 8, height: 8, borderRadius: '50%',
          background: '#00e5a0', mixBlendMode: 'screen',
        }}
      />
      {/* Ring */}
      <div
        className="custom-cursor"
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9998,
          transform: `translate(${trail.x - (hovered ? 20 : 14)}px, ${trail.y - (hovered ? 20 : 14)}px)`,
          width: hovered ? 40 : 28, height: hovered ? 40 : 28,
          borderRadius: '50%',
          border: `1px solid rgba(0,229,160,${hovered ? 0.8 : 0.35})`,
          transition: 'width 0.3s, height 0.3s, border-color 0.3s',
        }}
      />
    </>
  );
}

/* ─────────────────────────────────────────
   GLOBAL BACKGROUND (fixed, shared)
───────────────────────────────────────── */
function Background() {
  const canvasRef = useRef(null);
  const mouse = useMouse();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const h = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let particles = [];
    const count = 50;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 1.5 + 0.5;
      }
      update() {
        if (!reducedMotion) {
          this.x += this.vx;
          this.y += this.vy;

          // Mouse repel
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const angle = Math.atan2(dy, dx);
            const force = (150 - dist) / 150;
            this.x -= Math.cos(angle) * force * 1.5;
            this.y -= Math.sin(angle) * force * 1.5;
          }

          if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
          if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 160, 0.4)';
        ctx.fill();
      }
    }

    for (let i = 0; i < count; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      ctx.beginPath();
      ctx.lineWidth = 0.5;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 229, 160, ${0.1 * (1 - dist / 120)})`;
          }
        }
      }
      ctx.stroke();

      particles.forEach(p => {
        p.update();
        p.draw();
      });
      raf = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [mouse, reducedMotion]);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: '#070a0e' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
      {/* Ambient gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background:
          'radial-gradient(ellipse 80% 60% at 20% 0%, rgba(0,229,160,0.06) 0%, transparent 60%),' +
          'radial-gradient(ellipse 60% 60% at 80% 100%, rgba(96,239,255,0.04) 0%, transparent 60%)',
      }} />
      <div className="grid-overlay" />
    </div>
  );
}

/* ─────────────────────────────────────────
   SCROLL PROGRESS BAR
   (bonus: free quick-win from the audit)
───────────────────────────────────────── */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const h = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: 2,
        width: `${progress}%`,
        background: 'linear-gradient(90deg, var(--accent), #60efff)',
        zIndex: 10000,
        transition: 'width 0.1s linear',
        pointerEvents: 'none',
        boxShadow: '0 0 8px rgba(0,229,160,0.5)',
      }}
    />
  );
}

/* ─────────────────────────────────────────
   FOOTER
───────────────────────────────────────── */
function Footer() {
  return (
    <footer className="relative" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Brand */}
          <div>
            <a href="#" className="font-display text-xl font-bold text-ink hover:text-accent transition-colors block mb-1"
              style={{ letterSpacing: '-0.03em', textDecoration: 'none' }}>
              Maina<span className="text-accent">.</span>
            </a>
            <p className="font-mono-custom text-ink-faint" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
              © {new Date().getFullYear()} Maina Cyrus — All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-8">
            {['Privacy', 'Terms', 'LinkedIn'].map(item => (
              <a key={item} href="#" className="nav-link" style={{ fontSize: 10 }}>{item}</a>
            ))}
          </nav>

          {/* Scroll to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="glass rounded-md flex items-center justify-center text-ink-muted hover:text-accent hover:border-accent transition-all"
            style={{ width: 44, height: 44, transition: 'all 0.2s ease' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>
        </div>

        {/* Ruled decoration */}
        <div className="mt-10 flex flex-col gap-1.5">
          {[1, 0.4, 0.15].map((op, i) => (
            <div key={i} className="ruled-line" style={{ opacity: op }} />
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   APP
───────────────────────────────────────── */
const App = () => {
  return (
    <div className="relative">
      <ScrollProgress />
      <Cursor />
      <Background />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Projects />
          <Experience />
          <GitHubHeatmap />
          <SocialProof />
          <Contact />
          <TechStack />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;