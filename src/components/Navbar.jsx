import React, { useState } from 'react';
import { useScrollY } from '../App';

const NAV_ITEMS = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

const Navbar = () => {
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 30;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ padding: scrolled ? '10px 0' : '20px 0' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="flex items-center justify-between rounded-lg px-6"
          style={{
            background: scrolled ? 'rgba(7,10,14,0.92)' : 'rgba(7,10,14,0.6)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: `1px solid ${scrolled ? 'rgba(0,229,160,0.15)' : 'rgba(255,255,255,0.06)'}`,
            padding: '14px 24px',
            transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
            boxShadow: scrolled ? '0 0 40px rgba(0,229,160,0.06)' : 'none',
          }}
        >
          {/* Logo */}
          <a
            href="#"
            className="font-display font-bold text-ink hover:text-accent transition-colors"
            style={{ fontSize: 20, letterSpacing: '-0.03em', textDecoration: 'none' }}
          >
            Cyrus<span className="text-accent">.</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
                {item}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex btn-primary py-2.5 px-5 text-xs"
          >
            Hire Me
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-ink-muted hover:text-ink transition-colors p-1"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <path d="M18 6L6 18M6 6l12 12" />
                : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div
            className="glass-elevated mt-2 rounded-lg px-6 py-5 flex flex-col gap-5 md:hidden"
          >
            {NAV_ITEMS.map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link"
                style={{ fontSize: 12 }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary text-center justify-center mt-2"
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;