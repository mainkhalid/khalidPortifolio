import React, { useEffect, useState, useRef } from 'react';
import { Reveal } from '../App';

// ─── Config ────────────────────────────────────────────────────
const GITHUB_USERNAME = 'mainkhalid'; // ← your real GitHub username

function buildWeeks(contributions) {
  const map = {};
  contributions.forEach(({ date, count }) => { map[date] = count; });

  const today = new Date();
  // Go back ~52 weeks, align to Sunday
  const start = new Date(today);
  start.setDate(today.getDate() - 364);
  // Align to Sunday
  start.setDate(start.getDate() - start.getDay());

  const weeks = [];
  let week = [];
  let cursor = new Date(start);

  while (cursor <= today) {
    const iso = cursor.toISOString().split('T')[0];
    week.push({ date: iso, count: map[iso] || 0 });
    if (cursor.getDay() === 6) {
      weeks.push(week);
      week = [];
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  if (week.length) weeks.push(week);
  return weeks;
}

function getLevel(count) {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAY_LABELS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// ─── Component ─────────────────────────────────────────────────
const GitHubHeatmap = () => {
  const [weeks, setWeeks]       = useState([]);
  const [totalContribs, setTotal] = useState(0);
  const [currentStreak, setStreak] = useState(0);
  const [longestStreak, setLongest] = useState(0);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(false);
  const [tooltip, setTooltip]   = useState(null); // { x, y, date, count }
  const [monthLabels, setMonthLabels] = useState([]);
  const gridRef = useRef(null);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        // GitHub's contribution graph is not in REST API — we use a CORS proxy
        // to fetch the SVG contribution calendar from GitHub's profile page,
        // then parse the data attributes from it.
        const proxyUrl = `https://api.github.com/users/${GITHUB_USERNAME}/events?per_page=100`;

        // Approach: Use GitHub's contribution API via ghchart or similar
        // We'll use the public GitHub contributions endpoint
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
        );

        if (!res.ok) throw new Error('fetch failed');
        const data = await res.json();

        // data.contributions: [{ date, count }]
        const contribs = data.contributions || [];
        const builtWeeks = buildWeeks(contribs);
        setWeeks(builtWeeks);

        // Total
        const total = contribs.reduce((s, c) => s + c.count, 0);
        setTotal(total);

        // Current streak (from today backwards)
        const sorted = [...contribs].sort((a, b) => b.date.localeCompare(a.date));
        let streak = 0;
        for (const c of sorted) {
          if (c.count > 0) streak++;
          else break;
        }
        setStreak(streak);

        // Longest streak
        let longest = 0, cur = 0;
        for (const c of contribs) {
          if (c.count > 0) { cur++; longest = Math.max(longest, cur); }
          else cur = 0;
        }
        setLongest(longest);

        // Month labels: find which week each month starts
        const labels = [];
        builtWeeks.forEach((week, wi) => {
          const firstDay = week[0];
          if (!firstDay) return;
          const d = new Date(firstDay.date);
          if (d.getDate() <= 7) {
            labels.push({ month: MONTH_LABELS[d.getMonth()], weekIdx: wi });
          }
        });
        setMonthLabels(labels);

      } catch (e) {
        console.error(e);
        setError(true);
        // Generate mock data so component still looks good
        const mock = [];
        for (let i = 364; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          mock.push({ date: d.toISOString().split('T')[0], count: Math.random() > 0.4 ? Math.floor(Math.random() * 10) : 0 });
        }
        setWeeks(buildWeeks(mock));
        setTotal(mock.reduce((s, c) => s + c.count, 0));
        setStreak(7);
        setLongest(21);
      } finally {
        setLoading(false);
      }
    };

    fetchContributions();
  }, []);

  const CELL = 13;
  const GAP  = 3;
  const STEP = CELL + GAP;

  const handleCellMouseEnter = (e, cell) => {
    const rect = gridRef.current?.getBoundingClientRect();
    const cellRect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      x: cellRect.left - rect.left + CELL / 2,
      y: cellRect.top  - rect.top,
      date: cell.date,
      count: cell.count,
    });
  };

  const handleCellMouseLeave = () => setTooltip(null);

  const formatDate = (iso) => {
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const gridWidth  = weeks.length * STEP - GAP;
  const gridHeight = 7 * STEP - GAP;

  return (
    <section id="github" className="py-28 relative overflow-hidden">
      <div className="grid-overlay" />
      <div
        className="glow-blob"
        style={{ width: 500, height: 500, top: '30%', right: -150, background: 'rgba(0,229,160,0.04)' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <Reveal><p className="section-eyebrow">Open Source Activity</p></Reveal>
        <Reveal delay={80}>
          <h2 className="section-title mb-4">
            GitHub <span className="outline-text">Contributions</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="section-subtitle mb-12" style={{ maxWidth: 520 }}>
            Real-time commit history — shipping consistently, one green square at a time.
          </p>
        </Reveal>

        {/* Stats row */}
        <Reveal delay={180}>
          <div
            className="grid grid-cols-3 gap-4 mb-8"
            style={{ maxWidth: 460 }}
          >
            {[
              { label: 'Contributions (yr)', value: loading ? '—' : totalContribs.toLocaleString() },
              { label: 'Current Streak',     value: loading ? '—' : `${currentStreak}d` },
              { label: 'Longest Streak',     value: loading ? '—' : `${longestStreak}d` },
            ].map(({ label, value }) => (
              <div key={label} className="glass rounded-lg" style={{ padding: '16px 18px' }}>
                <p
                  className="font-display font-bold text-ink"
                  style={{ fontSize: 26, lineHeight: 1, marginBottom: 6 }}
                >
                  <span className="text-gradient">{value}</span>
                </p>
                <p
                  className="font-mono-custom text-ink-faint"
                  style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Heatmap */}
        <Reveal delay={220}>
          <div
            className="glass rounded-xl"
            style={{ padding: '28px 28px 22px', overflowX: 'auto' }}
          >
            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 120, color: 'var(--text-muted)' }}>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                <span className="font-mono-custom" style={{ fontSize: 11, letterSpacing: '0.1em' }}>
                  Fetching contribution data…
                </span>
              </div>
            ) : (
              <div style={{ position: 'relative' }} ref={gridRef}>

                {/* Month labels */}
                <div style={{ position: 'relative', height: 18, marginLeft: 28, marginBottom: 4 }}>
                  {monthLabels.map(({ month, weekIdx }) => (
                    <span
                      key={`${month}-${weekIdx}`}
                      className="font-mono-custom text-ink-faint"
                      style={{
                        position: 'absolute',
                        left: weekIdx * STEP,
                        fontSize: 9,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {month}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  {/* Day labels */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: GAP, paddingTop: 1 }}>
                    {DAY_LABELS.map((day, i) => (
                      <div
                        key={day}
                        className="font-mono-custom text-ink-faint"
                        style={{
                          height: CELL,
                          fontSize: 8,
                          letterSpacing: '0.1em',
                          display: 'flex',
                          alignItems: 'center',
                          opacity: i % 2 === 0 ? 1 : 0,
                          userSelect: 'none',
                        }}
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Grid */}
                  <div style={{ display: 'flex', gap: GAP, position: 'relative' }}>
                    {weeks.map((week, wi) => (
                      <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: GAP }}>
                        {week.map((cell, di) => {
                          const level = getLevel(cell.count);
                          const colors = [
                            'rgba(255,255,255,0.05)',
                            'rgba(0,229,160,0.2)',
                            'rgba(0,229,160,0.45)',
                            'rgba(0,229,160,0.72)',
                            'rgba(0,229,160,1)',
                          ];
                          return (
                            <div
                              key={cell.date}
                              onMouseEnter={e => handleCellMouseEnter(e, cell)}
                              onMouseLeave={handleCellMouseLeave}
                              style={{
                                width: CELL,
                                height: CELL,
                                borderRadius: 2,
                                background: colors[level],
                                cursor: 'crosshair',
                                transition: 'transform 0.1s ease, box-shadow 0.1s ease',
                                boxShadow: level >= 3 ? `0 0 ${level * 3}px rgba(0,229,160,${level * 0.15})` : 'none',
                              }}
                              onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.4)'; e.currentTarget.style.zIndex = 10; }}
                              onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.zIndex = 1; }}
                            />
                          );
                        })}
                      </div>
                    ))}

                    {/* Tooltip */}
                    {tooltip && (
                      <div
                        style={{
                          position: 'absolute',
                          left: tooltip.x,
                          top: tooltip.y - 42,
                          transform: 'translateX(-50%)',
                          background: 'rgba(7,10,14,0.95)',
                          border: '1px solid rgba(0,229,160,0.3)',
                          borderRadius: 6,
                          padding: '6px 10px',
                          pointerEvents: 'none',
                          whiteSpace: 'nowrap',
                          zIndex: 20,
                        }}
                      >
                        <span
                          className="font-mono-custom text-ink"
                          style={{ fontSize: 11, letterSpacing: '0.05em' }}
                        >
                          <span style={{ color: 'var(--accent)' }}>{tooltip.count}</span>{' '}
                          contribution{tooltip.count !== 1 ? 's' : ''} · {formatDate(tooltip.date)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Legend */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    justifyContent: 'flex-end',
                    marginTop: 14,
                  }}
                >
                  <span
                    className="font-mono-custom text-ink-faint"
                    style={{ fontSize: 9, letterSpacing: '0.1em', marginRight: 4 }}
                  >
                    Less
                  </span>
                  {[0,1,2,3,4].map(level => (
                    <div
                      key={level}
                      style={{
                        width: 11, height: 11, borderRadius: 2,
                        background: [
                          'rgba(255,255,255,0.05)',
                          'rgba(0,229,160,0.2)',
                          'rgba(0,229,160,0.45)',
                          'rgba(0,229,160,0.72)',
                          'rgba(0,229,160,1)',
                        ][level],
                      }}
                    />
                  ))}
                  <span
                    className="font-mono-custom text-ink-faint"
                    style={{ fontSize: 9, letterSpacing: '0.1em', marginLeft: 4 }}
                  >
                    More
                  </span>
                </div>

                {/* Error notice */}
                {error && (
                  <p
                    className="font-mono-custom text-ink-faint"
                    style={{ fontSize: 9, letterSpacing: '0.1em', textAlign: 'center', marginTop: 10, opacity: 0.5 }}
                  >
                    ⚠ Could not reach GitHub — showing sample data
                  </p>
                )}

                {/* Profile link */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 font-mono-custom text-ink-muted hover:text-accent transition-colors"
                    style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none' }}
                  >
                    View GitHub Profile
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </a>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default GitHubHeatmap;