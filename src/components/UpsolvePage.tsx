import { useEffect } from 'react';
import upsolveLogoImg from '../assets/upsolve-logo.png';

interface UpsolvePageProps {
  onBack: () => void;
}

const PROJECTS = [
  {
    number: '01',
    tag: 'Learning Tool',
    name: 'UPsolve Learn',
    domain: 'learn.upsolve.study',
    desc: 'Interactive learning tool built to help students study computer science topics, sharpen problem-solving workflows, and build mastery through structured practice.',
    pills: ['Interactive Learning', 'Study Tooling', 'Club Flagship'],
    primaryLabel: 'Launch learn.upsolve.study ↗',
    primaryUrl: 'https://learn.upsolve.study',
    repoUrl: 'https://github.com/upsolve-org/learn.upsolve.study',
  },
  {
    number: '02',
    tag: 'CP Curriculum',
    name: 'Competitive Programming Course',
    domain: 'comprog.upsolve.study',
    desc: 'Structured competitive programming course covering core algorithms, data structures, and ICPC-style contest techniques from fundamentals to advanced problem solving.',
    pills: ['Algorithms & DS', 'ICPC Preparation', 'Structured Course'],
    primaryLabel: 'Open comprog.upsolve.study ↗',
    primaryUrl: 'https://comprog.upsolve.study',
    repoUrl: 'https://github.com/upsolve-org/ComProg',
  },
];

const ARENAS = [
  {
    number: '01',
    group: 'Build & Code',
    title: 'Hackathons',
    desc: '24 to 48 hour sprints where we build working prototypes, AI tools, and full-stack apps from scratch.',
  },
  {
    number: '02',
    group: 'Pitch & Break',
    title: 'Pitching Competitions',
    desc: 'Turning technical builds into clear product stories and startup pitches that hold up under Q&A.',
  },
  {
    number: '03',
    group: 'Build & Code',
    title: 'Competitive Programming',
    desc: 'ICPC-style algorithmic problem solving covering data structures, graphs, dynamic programming, and speed.',
  },
  {
    number: '04',
    group: 'Pitch & Break',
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
    <div className="subpage">
      <nav className="subpage__nav">
        <button type="button" className="subpage__back" onClick={onBack}>
          ← Back to Journal
        </button>
      </nav>

      <header className="subpage__header subpage__header--wide">
        <div className="subpage__logo-lockup subpage__logo-lockup--upsolve">
          <img src={upsolveLogoImg} alt="UPsolve emblem" />
        </div>
        <div className="subpage__meta">
          <p className="subpage__kicker">
            Founder · University of the Philippines
          </p>
          <h1 className="upsolve-hero-title">
            UPsolve: Build. Compete. Pitch. Solve.
          </h1>
          <p className="subpage__desc">
            The Collective That Competes &amp; Ships. A student engineering and
            competition group from the University of the Philippines built
            around teaming up, shipping projects, and entering contests across
            coding, security, and startups.
          </p>
          <div className="tag-row tag-row--compact">
            <span className="tag-pill">Founder</span>
            <span className="tag-pill">Hackathons</span>
            <span className="tag-pill">Competitive Programming</span>
            <span className="tag-pill">Pitching</span>
            <span className="tag-pill">CTF</span>
          </div>
          <div className="swb-actions">
            <a
              className="entry-detail__cta"
              href="https://www.upsolve.study/"
              target="_blank"
              rel="noopener noreferrer"
              data-node-id="4:69"
            >
              Visit upsolve.study ↗
            </a>
          </div>
        </div>
      </header>

      {/* BUILT BY UPSOLVE: LEARN & COMPROG */}
      <section className="upsolve-projects" aria-label="Built by UPsolve">
        <p className="gallery-section-label">Built by UPsolve · Open Infrastructure</p>

        <div className="upsolve-projects__grid">
          {PROJECTS.map((project) => (
            <article key={project.name} className="upsolve-project-card">
              <div className="arena-card__top">
                <span className="arena-card__num">PROJECT {project.number}</span>
                <span className="arena-card__group">{project.tag}</span>
              </div>
              <h2 className="upsolve-project-card__title">{project.name}</h2>
              <a
                className="upsolve-project-card__sub"
                href={project.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.domain} ↗
              </a>
              <p className="arena-card__desc">{project.desc}</p>
              <div className="tag-row tag-row--compact">
                {project.pills.map((pill) => (
                  <span key={pill} className="tag-pill">
                    {pill}
                  </span>
                ))}
              </div>
              <div className="upsolve-project-card__links">
                <a
                  className="upsolve-project-card__primary"
                  href={project.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.primaryLabel}
                </a>
                <a
                  className="upsolve-project-card__secondary"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="upsolve-arenas" aria-label="UPsolve four arenas">
        <p className="gallery-section-label">Four Arenas · How We Compete</p>

        <div className="upsolve-arenas__grid">
          {ARENAS.map((arena) => (
            <article key={arena.number} className="arena-card">
              <div className="arena-card__top">
                <span className="arena-card__num">{arena.number}</span>
                <span className="arena-card__group">{arena.group}</span>
              </div>
              <h2 className="arena-card__title">{arena.title}</h2>
              <p className="arena-card__desc">{arena.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
