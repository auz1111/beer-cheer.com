import { Link } from 'react-router-dom'

const WATCH_STYLES = [
  {
    id: 'pint_steps',
    name: '1. Pint Steps',
    tag: 'Reactive',
    desc: 'Golden pint glass that fills dynamically as you hit your daily step goal, complete with creamy foam cap and Happy Hour badge.',
  },
  {
    id: 'pint_batt',
    name: '2. Pint Battery',
    tag: 'Reactive',
    desc: 'Your watch battery poured into a cold pint — track charge level at a glance with a live percentage readout.',
  },
  {
    id: 'neon',
    name: '3. Neon Taproom',
    tag: 'Classic',
    desc: 'Retro glowing pub border with a bold split HH | MM neon clock, step progress bar, and Happy Hour accent.',
  },
  {
    id: 'gear',
    name: '4. Brewery Gear',
    tag: 'Classic',
    desc: 'Inspired by beer-cheer.com — 24-tooth brewery gear bezel, 3-bottle emblem, and an outer step-goal progress arc.',
  },
  {
    id: 'minimal',
    name: '5. Minimal Foam',
    tag: 'Classic',
    desc: 'Clean foam-wave header, oversized legible time, and subtle brewery accents.',
  },
  {
    id: 'conveyor',
    name: '6. Conveyor Lineup',
    tag: 'Cartoon Arcade',
    desc: 'Straight from Level 1 of Beer Cheer — five cartoon game bottles riding the brewery conveyor belt.',
  },
  {
    id: 'wheel',
    name: '7. Bottle Wheel',
    tag: 'Cartoon Analog',
    desc: 'Twelve mini cartoon game bottles form the analog hour ring with bold hands and a sweeping second hand.',
  },
  {
    id: 'badbeer',
    name: '8. Bad Beer Watch',
    tag: 'Cartoon Arcade',
    desc: 'Starring the iconic green Skull Bad Beer bottle flanked by Red Ale and Original Polka on a hazard ring.',
  },
  {
    id: 'snob',
    name: '9. Beer Snob',
    tag: 'Cartoon Reactive',
    desc: 'The Beer Snob snifter glass complete with gold monocle and handlebar moustache — fills with your daily steps.',
  },
  {
    id: 'mountain',
    name: '10. Starry Mountain',
    tag: 'Game World',
    desc: 'Purple starry mountain night from the Beer Cheer game with three cartoon bottles standing along the pine ridge.',
  },
  {
    id: 'rainbow',
    name: '11. Rainbow Brewery',
    tag: 'Rainbow Levels',
    desc: 'Full-spectrum rainbow sunburst rays, cartoon clouds, five game bottles, and a rainbow battery meter.',
  },
]

const COLOR_THEMES = [
  { name: 'Lager Gold', color: '#f2b705' },
  { name: 'IPA Amber', color: '#e86a17' },
  { name: 'Stout Dark', color: '#c9964c' },
  { name: 'Berry Sour', color: '#e63975' },
  { name: 'Arcade Teal', color: '#14b8a6' },
  { name: 'Bad Beer Green', color: '#22c55e' },
]

export default function WatchFacePage({ footer }) {
  return (
    <div className="watch-face-page">
      <div className="wf-inner">
        <header className="wf-hero">
          <Link to="/" className="wf-logo-link" aria-label="Back to Beer Cheer home">
            <img
              src="/legacy/images/beer-cheer-logo-no-gear.png"
              alt="Beer Cheer"
              className="wf-logo"
            />
          </Link>
          <span className="wf-pill">WEAR OS 6+ · WATCH FACE FORMAT 4 · FREE</span>
          <h1>Beer Cheer Watch Face</h1>
          <p className="wf-lead">
            11 handcrafted craft-beer &amp; cartoon arcade styles for Pixel Watch and Wear OS —
            featuring reactive pint fills, 6 beer-inspired color themes, 2 customizable
            complication slots, Happy Hour accents, and battery-friendly Always-On display.
          </p>
          <div className="wf-cta-row">
            <a
              className="wf-btn-primary"
              href="https://play.google.com/store/apps/details?id=com.beercheer.watchface"
              target="_blank"
              rel="noreferrer"
            >
              Get it Free on Google Play
            </a>
            <Link className="wf-btn-secondary" to="/play">
              Play Beer Cheer in Browser
            </Link>
          </div>
          <p className="wf-subnote">
            100% offline Watch Face Format 4 · Zero ads · Zero data collection ·{' '}
            <Link to="/privacy-policy#watch-face">Watch Face Privacy Policy</Link>
          </p>
        </header>

        <section className="wf-themes" aria-label="Color themes">
          <h2>6 Beer &amp; Arcade Color Themes</h2>
          <div className="wf-theme-list">
            {COLOR_THEMES.map((t) => (
              <div key={t.name} className="wf-theme-chip">
                <span className="wf-swatch" style={{ backgroundColor: t.color }} />
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="wf-gallery" aria-label="Watch face styles">
          <h2>All 11 Included Styles</h2>
          <div className="wf-grid">
            {WATCH_STYLES.map((style) => (
              <article key={style.id} className="wf-card">
                <div className="wf-bezel">
                  <img
                    src={`/watch-face/${style.id}.webp`}
                    alt={`${style.name} Wear OS watch face screenshot`}
                    width="480"
                    height="480"
                    loading="lazy"
                  />
                </div>
                <div className="wf-card-body">
                  <div className="wf-card-head">
                    <h3>{style.name}</h3>
                    <span className="wf-tag">{style.tag}</span>
                  </div>
                  <p>{style.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wf-specs">
          <h2>Built for Battery &amp; Privacy</h2>
          <ul>
            <li>
              <strong>Watch Face Format 4 (Wear OS 6+ / API 36):</strong> Native declarative format
              with zero background code for smooth performance and all-day battery life.
            </li>
            <li>
              <strong>Low-Power Always-On Display (AOD):</strong> Crisp outlined ambient faces
              verified at 2.5%–7.6% lit pixels (well under Google&apos;s 15% limit).
            </li>
            <li>
              <strong>Customizable Complications:</strong> Two swappable slots for weather, steps,
              sunrise/sunset, calendar, and more.
            </li>
            <li>
              <strong>No Tracking or Network Access:</strong> Read our{' '}
              <Link to="/privacy-policy#watch-face">Watch Face Privacy Policy</Link>.
            </li>
          </ul>
        </section>
      </div>
      {footer}
    </div>
  )
}
