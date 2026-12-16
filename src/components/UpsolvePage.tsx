import { useEffect } from 'react';
import upsolveLogoImg from '../assets/upsolve-logo.png';
import '../styles/pages/upsolve.css';
import { SubpageNav } from './SubpageNav';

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
    name: 'UPsolve Learn',
    kind: 'Interactive study tool, club flagship',
    domain: 'learn.upsolve.study',
    desc: 'Interactive study tool built to help students review computer science topics and practice problem solving in a structured way.',
    primaryUrl: 'https://learn.upsolve.study',
    repoUrl: 'https://github.com/upsolve-org/learn.upsolve.study',
  },
  {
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
    track: 'Build & code',
    title: 'Hackathons',
    desc: '24 to 48 hour sprints where we build working prototypes, AI tools, and full-stack apps from scratch.',
  },
  {
    track: 'Pitch & break',
    title: 'Pitching Competitions',
    desc: 'Turning technical builds into clear product stories and startup pitches that hold up under Q&A.',
  },
  {
    track: 'Build & code',
    title: 'Competitive Programming',
    desc: 'ICPC-style algorithmic problem solving covering data structures, graphs, dynamic programming, and speed.',
  },
  {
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
      <SubpageNav onBack={onBack} exhibit="upsolve" />

      <main className="upsolve-sheet">
        <header className="sp-masthead">
          <p className="sp-context">
            <span>Organisation</span>
            <span className="sp-context__date">
              University of the Philippines
            </span>
          </p>

          <div className="sp-masthead__row">
            <div>
              <h1 className="sp-title">UPsolve</h1>
              <p className="sp-standfirst">
                A student organisation I founded for coding, security, and
                startup competitions
              </p>
            </div>
            <img
              className="sp-emblem upsolve-emblem"
              src={upsolveLogoImg}
              alt="UPsolve emblem"
            />
          </div>

          <dl className="sp-ledger upsolve-ledger" aria-label="UPsolve summary">
            {LEDGER_ITEMS.map((item) => (
              <div key={item.label} className="sp-ledger__item">
                <dt className="sp-term">{item.label}</dt>
                <dd className="sp-value">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="upsolve-intro">
            <p className="sp-lede">
              I started UPsolve so students at the University of the
              Philippines would have a home for teaming up, shipping projects,
              and entering contests across coding, security, and startups. Our
              study tools and competitive programming material stay open on the
              web for anyone training with us.
            </p>
            <a
              className="sp-link"
              href="https://www.upsolve.study/"
              target="_blank"
              rel="noopener noreferrer"
              data-node-id="4:69"
            >
              <span>Visit upsolve.study</span>
              <span className="sp-link__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </header>

        <section
          className="sp-section"
          aria-labelledby="upsolve-projects-heading"
        >
          <div className="sp-section-head">
            <h2 id="upsolve-projects-heading" className="sp-section-title">
              Built by UPsolve
            </h2>
            <span className="sp-section-meta">
              {PROJECTS.length} open projects
            </span>
          </div>

          <div className="upsolve-index__cols" aria-hidden="true">
            <span>No.</span>
            <span>Project</span>
            <span>What it is</span>
            <span className="upsolve-index__cols-right">Links</span>
          </div>

          <ol className="upsolve-index__list">
            {PROJECTS.map((project, i) => (
              <li key={project.name} className="upsolve-index__row">
                <span className="sp-num upsolve-index__num" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="upsolve-index__identity">
                  <h3 className="upsolve-index__name">{project.name}</h3>
                  <p className="upsolve-index__kind">{project.kind}</p>
                </div>
                <p className="upsolve-index__desc">{project.desc}</p>
                <div className="upsolve-index__links">
                  <a
                    className="sp-link"
                    href={project.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{project.domain}</span>
                    <span className="sp-link__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <a
                    className="sp-link sp-link--quiet"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>GitHub</span>
                    <span className="sp-link__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="sp-section" aria-labelledby="upsolve-arenas-heading">
          <div className="sp-section-head">
            <h2 id="upsolve-arenas-heading" className="sp-section-title">
              Four arenas
            </h2>
            <span className="sp-section-meta">How we compete</span>
          </div>

          <ol className="upsolve-arenas-grid">
            {ARENAS.map((arena, i) => (
              <li key={arena.title} className="upsolve-arena">
                <span className="sp-num upsolve-arena__num" aria-hidden="true">
                  {i + 1}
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
