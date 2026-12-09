import { useEffect, useMemo, useRef, useState } from 'react';
import './GithubPage.css';

const USER = 'Shashi2682';
const PROFILE_URL = `https://github.com/${USER}`;
const CACHE_KEY = 'gh-dashboard-v1';
const CACHE_MS = 30 * 60 * 1000;

// Repos to pin at the top, with clearer descriptions than the ones on GitHub.
const FEATURED = {
  SpringBootPractice: 'Exam & Question Paper Management System: a Spring Boot REST API with JPA, Hibernate, PostgreSQL and DTOs.',
  AIHabitTracker: 'AI-powered habit tracker with streaks, dashboards, AI suggestions and JWT auth.',
  'ai-resume-analyser': 'AI resume analyzer that scores ATS fit and returns specific feedback.',
  Mechichs: 'Vehicle service and rental platform connecting customers with mechanics and garages.',
  portfoliowebsite: 'This portfolio, built in React with a glassmorphism UI.',
};

const LEVEL_FILL = ['rgba(255,255,255,.06)', '#6b4f1d', '#9c7330', '#cf9a45', '#f5c46b'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

async function loadDashboard() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.data;
  } catch (e) { /* ignore bad cache */ }

  const [user, repos, contrib] = await Promise.all([
    getJson(`https://api.github.com/users/${USER}`),
    getJson(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`),
    getJson(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`).catch(() => null),
  ]);
  const data = { user, repos, contrib };
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch (e) { /* storage full */ }
  return data;
}

function formatDate(iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return new Date(iso).toLocaleDateString('en-IN', opts);
}

function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000);
  if (days < 1) return 'today';
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

/* ---------- Contribution heatmap ---------- */
function Heatmap({ days }) {
  const [tip, setTip] = useState(null);
  const scrollRef = useRef(null);
  useEffect(() => {
    // Start at the most recent weeks on narrow screens.
    if (scrollRef.current) scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  }, [days]);
  const CELL = 12;
  const GAP = 3;
  const STEP = CELL + GAP;
  const TOP = 18;
  const LEFT = 28;

  const { weeks, monthLabels } = useMemo(() => {
    const cols = [];
    const labels = [];
    const firstDow = new Date(days[0].date).getDay();
    let col = [];
    for (let i = 0; i < firstDow; i++) col.push(null);
    days.forEach((d) => {
      col.push(d);
      if (col.length === 7) { cols.push(col); col = []; }
    });
    if (col.length) cols.push(col);
    let lastMonth = -1;
    cols.forEach((w, i) => {
      const first = w.find(Boolean);
      if (!first) return;
      const m = new Date(first.date).getMonth();
      if (m !== lastMonth && i < cols.length - 2) { labels.push({ i, label: MONTHS[m] }); lastMonth = m; }
    });
    return { weeks: cols, monthLabels: labels };
  }, [days]);

  const width = LEFT + weeks.length * STEP;
  const height = TOP + 7 * STEP;

  const show = (d, wi, di) => setTip({
    x: ((LEFT + wi * STEP + CELL / 2) / width) * 100,
    y: TOP + di * STEP,
    text: `${d.count === 0 ? 'No' : d.count} contribution${d.count === 1 ? '' : 's'}`,
    date: formatDate(d.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
  });

  return (
    <div className="heatmap-scroll" ref={scrollRef}>
      <div className="heatmap" style={{ minWidth: width }} onMouseLeave={() => setTip(null)}>
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img"
          aria-label="Daily GitHub contributions over the last year, darker to brighter gold for more contributions">
          {monthLabels.map((m) => (
            <text key={`${m.label}-${m.i}`} x={LEFT + m.i * STEP} y={11} className="hm-axis">{m.label}</text>
          ))}
          {['Mon', 'Wed', 'Fri'].map((d, i) => (
            <text key={d} x={0} y={TOP + (1 + i * 2) * STEP + CELL - 2} className="hm-axis">{d}</text>
          ))}
          {weeks.map((w, wi) => w.map((d, di) => d && (
            <rect
              key={d.date}
              x={LEFT + wi * STEP}
              y={TOP + di * STEP}
              width={CELL}
              height={CELL}
              rx={3}
              fill={LEVEL_FILL[d.level] || LEVEL_FILL[0]}
              className="hm-cell"
              onMouseEnter={() => show(d, wi, di)}
            />
          )))}
        </svg>
        {tip && (
          <div className="hm-tip" style={{ left: `${tip.x}%`, top: tip.y }}>
            <strong>{tip.text}</strong>
            <span>{tip.date}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Language bars ---------- */
function LanguageBars({ repos }) {
  const [hover, setHover] = useState(null);
  const rows = useMemo(() => {
    const counts = {};
    repos.forEach((r) => { const l = r.language || 'Other'; counts[l] = (counts[l] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [repos]);
  const max = Math.max(...rows.map((r) => r[1]), 1);
  const total = repos.length;

  return (
    <ul className="bars" aria-label="Number of repositories by primary language">
      {rows.map(([lang, n]) => (
        <li
          key={lang}
          className={`bar-row ${hover && hover !== lang ? 'is-dim' : ''}`}
          onMouseEnter={() => setHover(lang)}
          onMouseLeave={() => setHover(null)}
        >
          <span className="bar-label">{lang}</span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${(n / max) * 100}%` }} />
          </span>
          <span className="bar-value">
            {n}
            <span className="bar-pct">{hover === lang ? ` · ${Math.round((n / total) * 100)}%` : ''}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Page ---------- */
export default function GithubPage() {
  const [state, setState] = useState({ status: 'loading' });
  const [lang, setLang] = useState('All');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    document.title = 'GitHub | Shashikant Kiran Nalawade';
    let alive = true;
    loadDashboard()
      .then((data) => alive && setState({ status: 'ready', ...data }))
      .catch((err) => alive && setState({ status: 'error', message: err.message }));
    return () => { alive = false; };
  }, []);

  const repos = useMemo(
    () => (state.repos || []).filter((r) => !r.fork && r.name.toLowerCase() !== USER.toLowerCase()),
    [state.repos],
  );

  const languages = useMemo(
    () => ['All', ...Array.from(new Set(repos.map((r) => r.language || 'Other'))).sort()],
    [repos],
  );

  const shown = useMemo(() => {
    const list = repos.filter((r) => lang === 'All' || (r.language || 'Other') === lang);
    const byDate = (a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at);
    if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'updated') return [...list].sort(byDate);
    return [...list].sort((a, b) => (FEATURED[b.name] ? 1 : 0) - (FEATURED[a.name] ? 1 : 0) || byDate(a, b));
  }, [repos, lang, sort]);

  const contribDays = state.contrib?.contributions || [];
  const contribTotal = state.contrib?.total?.lastYear;
  const activeDays = contribDays.filter((d) => d.count > 0).length;
  const busiest = contribDays.reduce((m, d) => (d.count > (m?.count || 0) ? d : m), null);

  return (
    <main id="main" className="gh">
      <div className="blob gh-blob-1" aria-hidden="true" />
      <div className="blob gh-blob-2" aria-hidden="true" />

      <section className="gh-hero">
        <a className="gh-back" href="/">← Back to portfolio</a>
        <div className="gh-profile glass">
          {state.user ? (
            <img className="gh-avatar" src={state.user.avatar_url} alt="GitHub avatar of Shashikant" />
          ) : <span className="gh-avatar gh-skel" aria-hidden="true" />}
          <div className="gh-id">
            <p className="label">GitHub dashboard</p>
            <h1>Shashikant’s <span className="serif">code, live.</span></h1>
            <p className="gh-sub">
              My public repositories, pulled from GitHub every time you visit. My Spring Boot and AWS work at S&amp;P Global
              lives in private company repos, so it doesn’t appear here.
            </p>
          </div>
          <div className="gh-actions">
            <a className="btn btn-primary" href={PROFILE_URL} target="_blank" rel="noreferrer">@{USER} on GitHub ↗</a>
          </div>
        </div>
      </section>

      {state.status === 'error' && (
        <section className="gh-section">
          <div className="gh-error glass">
            <strong>Couldn’t reach GitHub right now.</strong>
            <p>GitHub limits how often its API can be called ({state.message}). Try again in a few minutes, or open the profile directly.</p>
            <a className="link" href={PROFILE_URL} target="_blank" rel="noreferrer">Open github.com/{USER} →</a>
          </div>
        </section>
      )}

      {state.status !== 'error' && (
        <>
          <section className="gh-section">
            <ul className="gh-stats">
              {[
                { v: state.user?.public_repos, l: 'Public repositories' },
                { v: contribTotal, l: 'Public contributions, last 12 months' },
                { v: languages.length > 1 ? languages.length - 1 : undefined, l: 'Languages used' },
                { v: state.user ? formatDate(state.user.created_at, { month: 'short', year: 'numeric' }) : undefined, l: 'Coding on GitHub since' },
              ].map((s) => (
                <li className="gh-stat glass" key={s.l}>
                  <strong>{s.v ?? <span className="gh-skel gh-skel-num" />}</strong>
                  <span>{s.l}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="gh-section gh-two">
            <article className="gh-panel glass gh-panel-wide">
              <header className="gh-panel-head">
                <div>
                  <h2>Contribution activity</h2>
                  <p>
                    {contribDays.length
                      ? `${activeDays} active day${activeDays === 1 ? '' : 's'} in the last year${busiest ? `, busiest on ${formatDate(busiest.date)} (${busiest.count})` : ''}.`
                      : 'Loading activity…'}
                  </p>
                </div>
                <div className="hm-legend" aria-hidden="true">
                  <span>Less</span>
                  {LEVEL_FILL.map((c) => <i key={c} style={{ background: c }} />)}
                  <span>More</span>
                </div>
              </header>
              {contribDays.length ? <Heatmap days={contribDays} /> : <div className="gh-skel gh-skel-block" />}
              <p className="gh-note">Public repositories only. Private and company work isn’t counted.</p>
            </article>

            <article className="gh-panel glass">
              <header className="gh-panel-head">
                <div>
                  <h2>Languages</h2>
                  <p>Primary language of each public repository.</p>
                </div>
              </header>
              {repos.length ? <LanguageBars repos={repos} /> : <div className="gh-skel gh-skel-block" />}
            </article>
          </section>

          <section className="gh-section">
            <header className="gh-repos-head">
              <div>
                <h2>Repositories</h2>
                <p>{shown.length} of {repos.length} shown</p>
              </div>
              <label className="gh-sort">
                <span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="featured">Featured first</option>
                  <option value="updated">Recently updated</option>
                  <option value="name">Name</option>
                </select>
              </label>
            </header>
            <div className="gh-filters" role="group" aria-label="Filter by language">
              {languages.map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} className={`chip ${lang === l ? 'is-active' : ''}`} onClick={() => setLang(l)}>
                  {l}
                </button>
              ))}
            </div>

            <div className="gh-repos">
              {state.status === 'loading' && Array.from({ length: 6 }).map((_, i) => <div key={i} className="gh-repo glass gh-skel-card" />)}
              {shown.map((r) => (
                <a className={`gh-repo glass ${FEATURED[r.name] ? 'is-featured' : ''}`} key={r.id} href={r.html_url} target="_blank" rel="noreferrer">
                  <div className="gh-repo-top">
                    <h3>{r.name}</h3>
                    {FEATURED[r.name] && <span className="gh-pin">Featured</span>}
                  </div>
                  <p>{FEATURED[r.name] || r.description || 'No description yet.'}</p>
                  <div className="gh-repo-meta">
                    <span className="gh-lang"><i />{r.language || 'Other'}</span>
                    {r.stargazers_count > 0 && <span>★ {r.stargazers_count}</span>}
                    <span>Updated {timeAgo(r.pushed_at || r.updated_at)}</span>
                    {r.homepage && <span className="gh-live">Live site</span>}
                  </div>
                </a>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
