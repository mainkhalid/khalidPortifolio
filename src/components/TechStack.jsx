import React from 'react';
import { Reveal } from '../App';

// ─── Tech stack data ────────────────────────────────────────────
// Each icon is an inline SVG matching real brand colors.
// Two rows scroll in opposite directions for a dynamic layered feel.

const ROW_ONE = [
  {
    name: 'React',
    color: '#61dafb',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="2.139" fill="#61dafb"/>
        <path d="M12 6.5c4.5 0 8.5 1.567 8.5 3.5S16.5 13.5 12 13.5 3.5 11.933 3.5 10 7.5 6.5 12 6.5z" stroke="#61dafb" strokeWidth="1" fill="none"/>
        <path d="M8.5 8.134c2.25-3.897 5.25-6.33 7-5.366s1.75 4.83-.5 8.732-5.25 6.33-7 5.366-1.75-4.83.5-8.732z" stroke="#61dafb" strokeWidth="1" fill="none"/>
        <path d="M8.5 11.866c-2.25-3.897-2.75-7.768-1-8.732s4.75 1.47 7 5.366 2.75 7.768 1 8.732-4.75-1.47-7-5.366z" stroke="#61dafb" strokeWidth="1" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'Node.js',
    color: '#68a063',
    icon: (
      <svg viewBox="0 0 24 24" fill="#68a063" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1.85c-.27 0-.55.07-.78.2L3.78 6.35C3.3 6.6 3 7.1 3 7.65v8.7c0 .55.3 1.05.78 1.3l7.44 4.3c.23.13.5.2.78.2s.55-.07.78-.2l7.44-4.3c.48-.25.78-.75.78-1.3v-8.7c0-.55-.3-1.05-.78-1.3L12.78 2.05c-.23-.13-.5-.2-.78-.2zm0 2.2l6.5 3.75v7.5L12 19.05 5.5 15.3V7.8L12 4.05z"/>
      </svg>
    ),
  },
  {
    name: 'Python',
    color: '#3776ab',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C9.5 2 8 3.1 8 4.5V7h4v1H5.5C4.1 8 3 9.5 3 12s1.1 4 2.5 4H7v-2.5c0-1.4 1.1-2.5 2.5-2.5h5c1.1 0 2-.9 2-2V4.5C16.5 3.1 14.5 2 12 2zm-1.5 1.5c.4 0 .75.35.75.75S10.9 5 10.5 5s-.75-.35-.75-.75.35-.75.75-.75z" fill="#3776ab"/>
        <path d="M12 22c2.5 0 4-1.1 4-2.5V17h-4v-1h6.5c1.4 0 2.5-1.5 2.5-4s-1.1-4-2.5-4H17v2.5c0 1.4-1.1 2.5-2.5 2.5h-5c-1.1 0-2 .9-2 2v4.5C7.5 20.9 9.5 22 12 22zm1.5-1.5c-.4 0-.75-.35-.75-.75s.35-.75.75-.75.75.35.75.75-.35.75-.75.75z" fill="#ffd43b"/>
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    color: '#3178c6',
    icon: (
      <svg viewBox="0 0 24 24" fill="#3178c6" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#3178c6"/>
        <path d="M14.5 11H16.5V17H18V11H20V9.5H14.5V11Z" fill="white"/>
        <path d="M13 14.5C13 15.88 11.88 17 10.5 17C9.12 17 8 15.88 8 14.5H9.5C9.5 15.05 9.95 15.5 10.5 15.5C11.05 15.5 11.5 15.05 11.5 14.5C11.5 13.95 11.05 13.5 10.5 13.5H10V12H10.5C11.05 12 11.5 11.55 11.5 11C11.5 10.45 11.05 10 10.5 10C9.95 10 9.5 10.45 9.5 11H8C8 9.62 9.12 8.5 10.5 8.5C11.88 8.5 13 9.62 13 11C13 11.74 12.7 12.42 12.2 12.92C12.7 13.42 13 14.1 13 14.5Z" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'Django',
    color: '#092e20',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.5 2h2v13.5c-1.1.2-1.9.3-2.8.3-2.6 0-4-1.2-4-3.4s1.3-3.5 3.6-3.5c.4 0 .7 0 1.2.1V2zm0 8.8c-.3-.1-.5-.1-.8-.1-1.2 0-1.9.7-1.9 2s.6 2 1.8 2c.3 0 .6 0 .9-.1V10.8zm5.5-7h2v2h-2V3.8zm0 4.2h2v12h-2V8z" fill="#44b78b"/>
      </svg>
    ),
  },
  {
    name: 'Docker',
    color: '#2496ed',
    icon: (
      <svg viewBox="0 0 24 24" fill="#2496ed" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.98 11.08h2.12v-1.9h-2.12v1.9zm-2.81 0h2.11v-1.9H11.17v1.9zm-2.81 0H10.5v-1.9H8.36v1.9zm-2.8 0h2.1v-1.9H5.56v1.9zm2.8-2.74h2.1V6.43H8.36v1.91zm2.81 0h2.11V6.43h-2.11v1.91zm2.81 0h2.12V6.43h-2.12v1.91zm2.79 2.74h2.11v-1.9h-2.11v1.9zm1.49 1.06c-.07-.06-.48-.12-.73-.08l-1.56.12-.12-1.2c-.12-.96-1.32-1.8-2.16-1.8H6.81c-.84 0-1.44.6-1.44 1.44v2.16c-.48-.06-1.08.06-1.44.42-.36.36-.36.84-.24 1.38.12.48.48.9.9 1.08.36.18.84.24 1.44.12.12.42.42.78.84.96.42.18.9.18 1.32 0 .54.6 1.32.96 2.16.96h4.68c1.2 0 2.4-.66 3.06-1.68l1.5-2.22c.24-.36.18-.96-.18-1.26z"/>
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    color: '#336791',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.13 12.83c.38-2.44.27-2.81.87-2.69l.21.02c.63.02 1.46-.1 1.94-.33 1.04-.5 1.66-1.34.63-1.12-.24.05-.47.07-.68.07-1.48-.02-2.2-1.08-2.53-2.72-.12-.59-.22-1.22-.34-1.77-.5-2.24-1.56-2.73-2.94-2.39C13.15 2.29 12 3.78 12 5.57v.5c0 .78.1 1.55.3 2.3h-.56A13.3 13.3 0 0 0 12 5.57v-.5c0-2.13 1.4-3.96 3.43-4.46 2.03-.5 3.74.51 4.35 3.18.12.55.22 1.18.34 1.77.27 1.34.75 1.92 1.6 1.93.17 0 .36-.02.55-.06.78-.16.59.6-.35 1.06-.39.18-1.09.3-1.58.29l-.27-.02c-1.05-.22-1.16.44-1.57 3.08-.13.82-.47 1.83-1.02 2.66 1.49-.2 2.46-1.82 2.65-3.67zm-4.56 6.12c-.83.43-1.85.68-3.04.68-4.3 0-6.16-3.06-6.16-6.95 0-3.72 2.04-6.58 5.22-6.58.4 0 .79.05 1.17.14.2.05.38.11.56.18a7.36 7.36 0 0 1 1.1-1.03c-.51-.12-1.03-.18-1.57-.18h-.06c-.5 0-.99.07-1.46.21C4.92 6.46 2.37 9.97 2.37 14.2c0 4.1 2.3 7.73 7.1 7.73 1.52 0 2.83-.4 3.9-1.09-.28-.27-.54-.57-.8-.89zM9.53 8.66c1.47 0 2.64.4 3.47.97.1.08.2.15.29.23-.27.27-.52.55-.73.86-.78-.65-1.79-1.06-3.03-1.06-2.32 0-4.11 1.84-4.11 5.48 0 3.32 1.62 5.14 4.08 5.14 1.04 0 1.88-.24 2.57-.64.25.31.52.6.8.87a5.73 5.73 0 0 1-3.37 1.01c-2.97 0-5.9-1.86-5.9-6.38 0-4.17 2.6-6.48 5.93-6.48z" fill="#336791"/>
      </svg>
    ),
  },
  {
    name: 'Git',
    color: '#f05032',
    icon: (
      <svg viewBox="0 0 24 24" fill="#f05032" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.658 2.66a1.838 1.838 0 1 1-1.1 1.045l-2.48-2.48v6.511a1.842 1.842 0 1 1-1.511-.046V9.227a1.842 1.842 0 0 1-.997-2.416L7.618 4.053.454 11.22a1.55 1.55 0 0 0 0 2.187L10.934 23.89a1.55 1.55 0 0 0 2.187 0L23.546 13.11a1.55 1.55 0 0 0 0-2.19"/>
      </svg>
    ),
  },
];

const ROW_TWO = [
  {
    name: 'GitHub',
    color: '#e6edf3',
    icon: (
      <svg viewBox="0 0 24 24" fill="#e6edf3" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
      </svg>
    ),
  },
  {
    name: 'VS Code',
    color: '#0078d4',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 19.988V4.014a1.5 1.5 0 0 0-.85-1.427zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" fill="#0078d4"/>
      </svg>
    ),
  },
  {
    name: 'Java',
    color: '#ed8b00',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149m-.575-2.627s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218m4.84-4.458c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.95 20.975s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82m-10.055-7.554s-4.359 1.037-1.543 1.413c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.981.623-10.522-.568 2.082-1.006 3.775-.893 3.775-.893m7.824 4.371c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118m-8.362-13.99S5.5 4.585 10.81 6.985c1.55.715 4.678 2.272 6.267 3.27-.715-4.073-4.572-4.844-5.414-4.453" fill="#5382a1"/>
        <path d="M14.152 1S17.204 3.298 11 7.138c-5.02 2.966-.725 4.293.001 6.073C8.818 9.854 7.145 8.03 8.29 6.173 9.888 3.628 15.145 2.993 14.152 1" fill="#e76f00"/>
      </svg>
    ),
  },
  {
    name: 'Kotlin',
    color: '#7f52ff',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 24H0V0h24L12 12z" fill="url(#kotlin-grad)"/>
        <defs>
          <linearGradient id="kotlin-grad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E44857"/>
            <stop offset="50%" stopColor="#C711E1"/>
            <stop offset="100%" stopColor="#7F52FF"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: 'Android Studio',
    color: '#3ddc84',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.493 2.532l.974-1.722A.252.252 0 0 0 15.36.5a.252.252 0 0 0-.343.093l-.985 1.74a6.31 6.31 0 0 0-4.063 0L9.984.593A.252.252 0 0 0 9.64.5a.252.252 0 0 0-.093.31l.974 1.722C8.18 3.444 6.75 5.224 6.75 7.31h10.5c0-2.086-1.43-3.866-2.757-4.778zM9.5 5.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zm5 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zM6 8.25a1.25 1.25 0 0 0-1.25 1.25v5.25a1.25 1.25 0 1 0 2.5 0V9.5A1.25 1.25 0 0 0 6 8.25zm12 0a1.25 1.25 0 0 0-1.25 1.25v5.25a1.25 1.25 0 1 0 2.5 0V9.5A1.25 1.25 0 0 0 18 8.25zm-10.75.5h9.5v8.5a1 1 0 0 1-1 1H9.5v2.5a1.25 1.25 0 1 1-2.5 0v-2.5H7a1 1 0 0 1-1-1v-8.5h1.25zm5.5 11h-1.5v2.5a1.25 1.25 0 1 0 2.5 0v-2.5h-1z" fill="#3ddc84"/>
      </svg>
    ),
  },
  {
    name: 'Redis',
    color: '#d82c20',
    icon: (
      <svg viewBox="0 0 24 24" fill="#d82c20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.5 2.661L7.508 4.168l-3.093-1.36L1 4.294v1.483l1.84.817v3.612L1 11.024v1.483l3.099 1.361 3.109-1.361 3.099 1.361 3.109-1.361V11.024l-1.842-.818V6.594l1.842-.817V4.294zm-.818 9.278L7.508 13.09l-2.175-.956V8.522l2.175-.957 2.174.957zm-2.174-6.03L5.333 7.135 3.159 6.178l2.174-.956zm9.742 2.196l-2.992 1.507-3.093-1.36-3.415 1.486v1.483l1.84.818v3.612l-1.84.817v1.483l3.099 1.361 3.109-1.361 3.099 1.361 3.109-1.361V16.448l-1.842-.818v-3.612l1.842-.817V9.717zm-.817 9.278l-2.175 1.151-2.175-.956v-3.612l2.175-.957 2.175.957zm-2.175-6.03l-2.175.957-2.174-.957 2.174-.956z"/>
      </svg>
    ),
  },
  {
    name: 'GraphQL',
    color: '#e10098',
    icon: (
      <svg viewBox="0 0 24 24" fill="#e10098" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18.75A8.75 8.75 0 1 1 20.75 12 8.76 8.76 0 0 1 12 20.75zM7.5 13.25a1.25 1.25 0 1 0 1.25 1.25A1.25 1.25 0 0 0 7.5 13.25zm9 0a1.25 1.25 0 1 0 1.25 1.25A1.25 1.25 0 0 0 16.5 13.25zM12 7a1.25 1.25 0 1 0 1.25 1.25A1.25 1.25 0 0 0 12 7zm-4.13 5.18l7.76-4.5-.63-1.08-7.76 4.5zm0 1.64l-.63 1.08 7.76 4.5.63-1.08zm9.13-1.07H7.5v1.25h9z"/>
      </svg>
    ),
  },
  {
    name: 'Celery',
    color: '#a9cc54',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" fill="#a9cc54"/>
      </svg>
    ),
  },
];

// ─── Single slider row ──────────────────────────────────────────
const SliderRow = ({ items, direction = 'left', speed = 35 }) => {
  // Duplicate items for seamless loop
  const doubled = [...items, ...items, ...items];

  return (
    <div
      style={{
        overflow: 'hidden',
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      <div
        className="slider-track"
        style={{
          display: 'flex',
          gap: 12,
          width: 'max-content',
          animationName: direction === 'left' ? 'marquee-left' : 'marquee-right',
          animationDuration: `${speed}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
      >
        {doubled.map((tech, i) => (
          <div
            key={`${tech.name}-${i}`}
            className="tech-pill"
            title={tech.name}
          >
            <div className="tech-icon" style={{ '--glow': tech.color }}>
              {tech.icon}
            </div>
            <span className="tech-label">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Main component ─────────────────────────────────────────────
const TechStack = () => {
  return (
    <>
      {/* Keyframe styles injected once */}
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }

        .slider-track {
          will-change: transform;
        }

        /* Pause on hover of the whole section */
        .tech-slider-section:hover .slider-track {
          animation-play-state: paused;
        }

        .tech-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 18px;
          background: rgba(13, 17, 23, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 999px;
          cursor: default;
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
          flex-shrink: 0;
          white-space: nowrap;
        }

        .tech-pill:hover {
          border-color: rgba(0, 229, 160, 0.35);
          background: rgba(0, 229, 160, 0.06);
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0, 229, 160, 0.1);
        }

        .tech-icon {
          width: 22px;
          height: 22px;
          flex-shrink: 0;
          filter: drop-shadow(0 0 4px color-mix(in srgb, var(--glow, #00e5a0) 60%, transparent));
          transition: filter 0.25s ease;
        }

        .tech-pill:hover .tech-icon {
          filter: drop-shadow(0 0 8px var(--glow, #00e5a0));
        }

        .tech-label {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(238, 242, 247, 0.55);
          transition: color 0.25s ease;
        }

        .tech-pill:hover .tech-label {
          color: rgba(238, 242, 247, 0.9);
        }
      `}</style>

      <section
        id="techstack"
        className="tech-slider-section py-24 relative overflow-hidden"
      >
        <div className="grid-overlay" />
        <div
          className="glow-blob"
          style={{ width: 400, height: 400, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'rgba(0,229,160,0.03)' }}
        />

        <div className="relative z-10">

          {/* Header */}
          <div className="max-w-6xl mx-auto px-6 mb-12">
            <Reveal>
              <p className="section-eyebrow">Stack & Tooling</p>
            </Reveal>
            <Reveal delay={80}>
              <div className="flex items-end justify-between flex-wrap gap-4">
                <h2 className="section-title">
                  Technologies <span className="outline-text">I use</span>
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 14,
                    fontStyle: 'italic',
                    fontWeight: 300,
                    color: 'rgba(238,242,247,0.55)',
                    maxWidth: 320,
                    lineHeight: 1.7,
                    marginBottom: 6,
                  }}
                >
                  Hover to pause · From language to deployment
                </p>
              </div>
            </Reveal>
          </div>

          {/* Separator */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.04)', marginBottom: 28 }} />

          {/* Row 1 — scrolls left */}
          <Reveal delay={120}>
            <div style={{ marginBottom: 14 }}>
              <SliderRow items={ROW_ONE} direction="left" speed={40} />
            </div>
          </Reveal>

          {/* Row 2 — scrolls right */}
          <Reveal delay={200}>
            <SliderRow items={ROW_TWO} direction="right" speed={36} />
          </Reveal>

          {/* Separator */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.04)', marginTop: 28 }} />

          {/* Footer line */}
          <div className="max-w-6xl mx-auto px-6 mt-8">
            <Reveal delay={260}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="pulse-dot" />
                <span
                  className="font-mono-custom"
                  style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(238,242,247,0.3)' }}
                >
                  {ROW_ONE.length + ROW_TWO.length} technologies · always learning
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default TechStack;