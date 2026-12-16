import { useEffect } from 'react';
import upsolveLogoImg from '../assets/upsolve-logo.png';
import '../styles/pages/upsolve.css';

interface UpsolvePageProps {
  onBack: () => void;
}

const LEDGER_ITEMS = [
  { label: 'Role', value: 'Founder' },
  { label: 'Focus', value: 'Coding, security, startups' },
  { label: 'Arenas', value: 'Hackathons, CP, Pitching, CTF' },
  { label: 'Open tooling', value: '2 published projects' },
];

const PROJECTS = [
  {
    number: '01',
    name: 'UPsolve Learn',
    kind: 'Interactive study tool, club flagship',
    domain: 'learn.upsolve.study',
    desc: 'Interactive study tool built to help students review computer science topics and practice problem solving in a structured way.',
    primaryUrl: 'https://learn.upsolve.study',
    repoUrl: 'https://github.com/upsolve-org/learn.upsolve.study',
  },
  {
    number: '02',
    name: 'Competitive Programming Course',
    kind: 'CP curriculum, algorithms & ICPC prep',
    domain: 'comprog.upsolve.study',
    desc: 'Structured competitive programming course covering core algorithms, data structures, and ICPC-style contest techniques from fundamentals to advanced problem solving.',
    primaryUrl: 'https://comprog.upsolve.study',
    repoUrl: 'https://github.com/upsolve-org/ComProg',
  },
];

const ARENAS = [
  {
    number: '01',
    track: 'Build & code',
    title: 'Hackathons',
    desc: '24 to 48 hour sprints where we build working prototypes, AI tools, and full-stack apps from scratch.',
  },
  {
    number: '02',
    track: 'Pitch & break',
    title: 'Pitching Competitions',
    desc: 'Turning technical builds into clear product stories and startup pitches that hold up under Q&A.',
  },
  {
    number: '03',
    track: 'Build & code',
    title: 'Competitive Programming',
    desc: 'ICPC-style algorithmic problem solving covering data structures, graphs, dynamic programming, and speed.',
  },
  {
    number: '04',
    track: 'Pitch & break',
    title: 'Capture The Flag (CTF)',
    desc: 'Security challenges across web exploitation, binary pwn, cryptography, and reverse engineering.',
  },
];

export function UpsolvePage({ onBack }: UpsolvePageProps) {
  useEffect(() => {
    document.body.classList.remove('is-horizontal', 'is-vertical');
    document.body.classList.add('is-subpage');
    window.scrollTo({ top: 0 });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <div className="subpage upsolve-page">
      <nav className="subpage__nav">
        <button type="button" className="subpage__back" onClick={onBack}>
          ← Back to Journal
        </button>
      </nav>

      <main className="upsolve-sheet">
        <header className="upsolve-masthead">
          <div className="upsolve-folio">
            <span>Organisation report</span>
            <span>Exhibit 01</span>
          </div>

          <div className="upsolve-masthead__body">
            <div className="upsolve-masthead__identity">
              <h1 className="upsolve-title">UPsolve</h1>
              <p className="upsolve-founding">
                Founded at the University of the Philippines
              </p>
              <p className="upsolve-statement">
                I started UPsolve so students at the University of the
                Philippines would have a home for teaming up, shipping projects,
                and entering contests across coding, security, and startups. Our
                study tools and competitive programming material stay open on
                the web for anyone training with us.
              </p>
              <div className="upsolve-masthead__actions">
                <a
                  className="upsolve-cta"
                  href="https://www.upsolve.study/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-node-id="4:69"
                >
                  <span>Visit upsolve.study</span>
                  <span className="upsolve-cta__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            <div className="upsolve-masthead__emblem">
              <img src={upsolveLogoImg} alt="UPsolve emblem" />
            </div>
          </div>

          <dl className="upsolve-ledger" aria-label="UPsolve summary">
            {LEDGER_ITEMS.map((item) => (
              <div key={item.label} className="upsolve-ledger__item">
                <dt className="upsolve-ledger__label">{item.label}</dt>
                <dd className="upsolve-ledger__value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section
          className="upsolve-section"
          aria-labelledby="upsolve-projects-heading"
        >
          <div className="upsolve-section__head">
            <div className="upsolve-section__heading">
              <span className="upsolve-section__num" aria-hidden="true">
                01
              </span>
              <h2
                id="upsolve-projects-heading"
                className="upsolve-section__title"
              >
                Built by UPsolve
              </h2>
            </div>
            <span className="upsolve-section__meta">
              Open infrastructure, {PROJECTS.length} entries
            </span>
          </div>

          <div className="upsolve-index__cols" aria-hidden="true">
            <span>No.</span>
            <span>Project</span>
            <span>What it is</span>
            <span className="upsolve-index__cols-right">Links</span>
          </div>

          <ol className="upsolve-index__list">
            {PROJECTS.map((project) => (
              <li key={project.name} className="upsolve-index__row">
                <span className="upsolve-index__num" aria-hidden="true">
                  {project.number}
                </span>
                <div className="upsolve-index__identity">
                  <h3 className="upsolve-index__name">{project.name}</h3>
                  <p className="upsolve-index__kind">{project.kind}</p>
                </div>
                <p className="upsolve-index__desc">{project.desc}</p>
                <div className="upsolve-index__links">
                  <a
                    className="upsolve-index__link"
                    href={project.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{project.domain}</span>
                    <span className="upsolve-link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <a
                    className="upsolve-index__repo"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>GitHub</span>
                    <span className="upsolve-link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="upsolve-section"
          aria-labelledby="upsolve-arenas-heading"
        >
          <div className="upsolve-section__head">
            <div className="upsolve-section__heading">
              <span className="upsolve-section__num" aria-hidden="true">
                02
              </span>
              <h2
                id="upsolve-arenas-heading"
                className="upsolve-section__title"
              >
                Four arenas
              </h2>
            </div>
            <span className="upsolve-section__meta">
              How we compete, {ARENAS.length} disciplines
            </span>
          </div>

          <ol className="upsolve-arenas-grid">
            {ARENAS.map((arena) => (
              <li key={arena.number} className="upsolve-arena">
                <span className="upsolve-arena__num" aria-hidden="true">
                  {arena.number}
                </span>
                <div className="upsolve-arena__body">
                  <div className="upsolve-arena__top">
                    <h3 className="upsolve-arena__title">{arena.title}</h3>
                    <span className="upsolve-arena__track">{arena.track}</span>
                  </div>
                  <p className="upsolve-arena__desc">{arena.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
