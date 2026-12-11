import { useState } from 'react';
import { CONTACT_EMAIL } from '../config.js';
import { games, PLATFORMS } from '../games.js';

const platforms = [
  {
    icon: '🌐',
    title: 'Web Games',
    text: 'Instant-play HTML5 games that run in any browser — published on portals like Poki and CrazyGames.',
  },
  {
    icon: '📱',
    title: 'Mobile',
    text: 'Polished games for phones and tablets, available on Google Play and the Apple App Store.',
  },
  {
    icon: '🖥️',
    title: 'PC / Steam',
    text: 'Simulation and management games for PC players, published on Steam.',
  },
  {
    icon: '🥽',
    title: 'Meta Quest VR & AR',
    text: 'Immersive virtual reality and mixed reality experiences designed for Meta Quest headsets.',
  },
];

const platformLabel = Object.fromEntries(PLATFORMS.map((p) => [p.id, p.label]));
const countFor = (id) => (id === 'all' ? games.length : games.filter((g) => g.platform === id).length);
const tabs = PLATFORMS.filter((p) => countFor(p.id) > 0);
const platformCount = tabs.length - 1;

function GameCard({ game, index }) {
  const base = import.meta.env.BASE_URL;
  return (
    <a
      className="game-card"
      href={game.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${game.title}: ${game.cta}`}
      style={{ '--i': index }}
    >
      <div className={`game-thumb${game.fit === 'icon' ? ' is-icon' : ''}`}>
        {game.fit === 'icon' && (
          <img className="game-thumb-bg" src={`${base}${game.image}`} alt="" aria-hidden="true" loading="lazy" />
        )}
        <img
          className="game-thumb-img"
          src={`${base}${game.image}`}
          alt={game.title}
          loading="lazy"
          style={game.imagePosition ? { objectPosition: game.imagePosition } : undefined}
        />
        <span className={`game-platform platform-${game.platform}`}>{platformLabel[game.platform]}</span>
      </div>
      <div className="game-body">
        <span className="game-tag">{game.tag}</span>
        <h3>{game.title}</h3>
        <p>{game.description}</p>
        <span className="game-cta">
          {game.cta} <span className="arrow">→</span>
        </span>
      </div>
    </a>
  );
}

export default function Home() {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? games : games.filter((g) => g.platform === filter);

  return (
    <>
      <section className="hero">
        <div className="hero-blobs" aria-hidden="true">
          <span className="blob blob-1" />
          <span className="blob blob-2" />
          <span className="blob blob-3" />
        </div>
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="eyebrow anim-up" style={{ '--d': '0s' }}>Games Studio</span>
            <h1 className="anim-up" style={{ '--d': '0.1s' }}>
              We make <span className="gradient-text">play</span> happen — everywhere.
            </h1>
            <p className="anim-up" style={{ '--d': '0.2s' }}>
              Playzo is an independent games studio creating fun, colourful experiences for the
              web, Android, iOS, Steam and Meta Quest VR &amp; AR.
            </p>
            <div className="hero-actions anim-up" style={{ '--d': '0.3s' }}>
              <a href="#games" className="btn btn-primary">Play our games</a>
              <a href="#contact" className="btn btn-ghost">Get in touch</a>
            </div>
            <div className="hero-stats anim-up" style={{ '--d': '0.4s' }}>
              <div><strong>{games.length}+</strong><span>Games published</span></div>
              <div><strong>{platformCount}</strong><span>Platforms</span></div>
            </div>
          </div>
          <div className="hero-logo anim-pop">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Playzo Games Studio" />
          </div>
        </div>
      </section>

      <section id="games" className="section">
        <div className="container">
          <h2 className="section-title reveal">Our Games</h2>
          <p className="section-sub reveal">Pick a platform and click any game to play it.</p>

          <div className="tabs reveal" role="tablist" aria-label="Filter games by platform">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={filter === t.id}
                className={`tab${filter === t.id ? ' active' : ''}`}
                onClick={() => setFilter(t.id)}
              >
                {t.label}
                <span className="tab-count">{countFor(t.id)}</span>
              </button>
            ))}
          </div>

          <div className="games-grid" key={filter}>
            {shown.map((g, i) => (
              <GameCard game={g} index={i} key={g.title} />
            ))}
          </div>
        </div>
      </section>

      <section id="platforms" className="section section-alt">
        <div className="container">
          <h2 className="section-title reveal">Platforms</h2>
          <p className="section-sub reveal">One studio, many ways to play.</p>
          <div className="grid">
            {platforms.map((p, i) => (
              <div className="card reveal" key={p.title} style={{ '--d': `${i * 0.08}s` }}>
                <div className="card-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about reveal">
          <h2 className="section-title">About Playzo</h2>
          <p>
            We believe games should be easy to pick up and hard to put down. From quick browser
            games to immersive VR worlds, every Playzo title is built with bright visuals, tight
            controls and a focus on pure fun — while respecting player privacy.
          </p>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact reveal">
          <h2 className="section-title">Contact</h2>
          <p className="section-sub">Partnerships, publishing, support or just saying hi.</p>
          <a className="btn btn-primary" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </section>
    </>
  );
}
