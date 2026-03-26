import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Reveal } from '../App';

const IconMail = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const IconPin = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [focused, setFocused] = useState(null);

  // Legacy reveal observer for any .reveal elements inside the section
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey || serviceId.includes('here')) {
        throw new Error('EmailJS keys not configured');
      }

      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setSent(true);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const CONTACT_INFO = [
    {
      icon: <IconMail />,
      label: 'Email',
      value: 'mainacyrus0898@gmail.com',
      href: 'mailto:mainacyrus0898@gmail.com',
    },
    {
      icon: <IconPin />,
      label: 'Location',
      value: 'Nairobi, Kenya — Remote',
      href: null,
    },
  ];

  const FIELDS = [
    { label: 'Full Name',      name: 'user_name',    type: 'text',  placeholder: 'Your name',           colSpan: 1, required: true },
    { label: 'Email Address',  name: 'user_email',   type: 'email', placeholder: 'email@example.com',   colSpan: 1, required: true },
    { label: 'Subject',        name: 'user_subject', type: 'text',  placeholder: "What's this about?",  colSpan: 2, required: false },
  ];

  return (
    <section id="contact" className="py-28 relative overflow-hidden" ref={sectionRef}>
      <div className="grid-overlay" />
      {/* Central ambient glow */}
      <div
        className="glow-blob"
        style={{
          width: 700, height: 600,
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          background: 'rgba(0,229,160,0.05)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <Reveal><p className="section-eyebrow">Get in Touch</p></Reveal>
        <Reveal delay={80}>
          <h2 className="section-title mb-16">
            Let's build<br />
            <span className="text-gradient">something epic.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* ── Info panel ── */}
          <Reveal style={{ gridColumn: 'span 2 / span 2' }}>
            <div
              className="glass rounded-xl h-full"
              style={{ padding: '36px 32px', display: 'flex', flexDirection: 'column' }}
            >
              <p className="section-subtitle mb-10" style={{ fontSize: 15 }}>
                Have a project in mind or just want to talk? I'm always open to discussing
                new opportunities and ambitious ideas.
              </p>

              <div className="flex flex-col gap-7">
                {CONTACT_INFO.map(({ icon, label, value, href }) => (
                  <div key={label} className="contact-row">
                    <div className="contact-icon">{icon}</div>
                    <div>
                      <p
                        className="font-mono-custom text-ink-faint"
                        style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 4 }}
                      >
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="font-display font-semibold text-ink hover:text-accent transition-colors"
                          style={{ fontSize: 13, textDecoration: 'none' }}
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="font-display font-semibold text-ink" style={{ fontSize: 13 }}>
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Status indicator */}
              <div className="mt-auto pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: 36 }}>
                <div className="flex items-center gap-3">
                  <span className="pulse-dot" />
                  <span
                    className="font-mono-custom text-ink-faint"
                    style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase' }}
                  >
                    Available for projects · Q1 2026
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Form ── */}
          <Reveal delay={120} style={{ gridColumn: 'span 3 / span 3' }}>
            <div className="glass rounded-xl" style={{ padding: '36px 32px' }}>
              {sent ? (
                /* Success state */
                <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
                  <div
                    style={{
                      width: 60, height: 60, borderRadius: '50%',
                      background: 'rgba(0,229,160,0.12)',
                      border: '1px solid rgba(0,229,160,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-ink" style={{ fontSize: 24, marginBottom: 8 }}>
                      Message sent.
                    </h3>
                    <p className="section-subtitle" style={{ fontSize: 15 }}>
                      I'll get back to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-ghost mt-2"
                    style={{ padding: '10px 24px', fontSize: 12 }}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                /* Form fields */
                <form
                  onSubmit={handleSubmit}
                  ref={formRef}
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}
                >
                  {FIELDS.map(({ label, name, type, placeholder, colSpan, required }) => (
                    <div key={name} style={{ gridColumn: `span ${colSpan}` }}>
                      <label className="field-label">{label}</label>
                      <input
                        type={type}
                        name={name}
                        placeholder={placeholder}
                        required={required}
                        className="field-input"
                        onFocus={() => setFocused(name)}
                        onBlur={() => setFocused(null)}
                      />
                    </div>
                  ))}

                  {/* Message textarea */}
                  <div style={{ gridColumn: 'span 2' }}>
                    <label className="field-label">Message</label>
                    <textarea
                      rows={5}
                      name="message"
                      placeholder="Tell me about your project…"
                      required
                      className="field-input"
                      style={{ resize: 'none' }}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                    />
                  </div>

                  {/* Submit */}
                  <div style={{ gridColumn: 'span 2' }}>
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ padding: '15px 0', fontSize: 13 }}
                    >
                      {sending ? (
                        <>
                          <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="22" y1="2" x2="11" y2="13"/>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                          </svg>
                        </>
                      )}
                    </button>
                    {error && (
                      <p className="text-red-500 font-mono-custom mt-4 text-center" style={{ fontSize: 11 }}>
                        Failed to send. Please check your config or try again later.
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;