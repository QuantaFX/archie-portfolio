import { useEffect, useRef, useState, type ReactNode } from 'react';
import upsolveLogoImg from '../assets/upsolve-logo.png';
import '../styles/pages/upsolve.css';
import { SubpageNav } from './SubpageNav';

interface UpsolvePageProps {
  onBack: () => void;
}

/** The four arenas, set as the subtasks of Problem U. */
const SUBTASKS = [
  {
    arena: 'Hackathons',
    track: 'Build & code',
    desc: '24 to 48 hour sprints where we build working prototypes, AI tools, and full-stack apps from scratch.',
  },
  {
    arena: 'Pitching Competitions',
    track: 'Pitch & break',
    desc: 'Turning technical builds into clear product stories and startup pitches that hold up under Q&A.',
  },
  {
    arena: 'Competitive Programming',
    track: 'Build & code',
    desc: 'ICPC-style algorithmic problem solving covering data structures, graphs, dynamic programming, and speed.',
  },
  {
    arena: 'Capture The Flag (CTF)',
    track: 'Pitch & break',
    desc: 'Security challenges across web exploitation, binary pwn, cryptography, and reverse engineering.',
  },
];

/** Samples are the arena descriptions rewritten as input and output. */
const SAMPLES = [
  {
    input: 'hackathon\n24 48',
    output: 'working prototype',
    note: 'The sprint runs between 24 and 48 hours. Anything that works counts: a prototype, an AI tool or a full-stack app, built from scratch.',
  },
  {
    input: 'ctf\nweb pwn crypto rev',
    output: 'flag{...}',
    note: 'The four categories are web exploitation, binary pwn, cryptography and reverse engineering.',
  },
];

/** The two open-source projects, attached to the problem like files. */
const ATTACHMENTS = [
  {
    name: 'UPsolve Learn',
    kind: 'Interactive study tool, club flagship',
    domain: 'learn.upsolve.study',
    desc: 'Interactive study tool built to help students review computer science topics and practice problem solving in a structured way.',
    primaryUrl: 'https://learn.upsolve.study',
    repo: 'upsolve-org/learn.upsolve.study',
    repoUrl: 'https://github.com/upsolve-org/learn.upsolve.study',
  },
  {
    name: 'Competitive Programming Course',
    kind: 'CP curriculum, algorithms & ICPC prep',
    domain: 'comprog.upsolve.study',
    desc: 'Structured competitive programming course covering core algorithms, data structures, and ICPC-style contest techniques from fundamentals to advanced problem solving.',
    primaryUrl: 'https://comprog.upsolve.study',
    repo: 'upsolve-org/ComProg',
    repoUrl: 'https://github.com/upsolve-org/ComProg',
  },
];

const SHEETS = 2;

function RunningHead({ right }: { right: string }) {
  return (
    <div className="upsolve-runhead" aria-hidden="true">
      <span>UPsolve Problem Set</span>
      <span>{right}</span>
    </div>
  );
}

function Folio({ page }: { page: number }) {
  return (
    <div className="upsolve-folio" aria-hidden="true">
      <span>Problem U: UPsolve</span>
      <span>
        Page {page} of {SHEETS}
      </span>
    </div>
  );
}

function ExternalLink({
  href,
  children,
  className = 'upsolve-link',
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {'\u2060'}
      <span className="upsolve-link__arrow" aria-hidden="true">
        ↗
      </span>
      <span className="upsolve-vh"> (opens in a new tab)</span>
    </a>
  );
}

export function UpsolvePage({ onBack }: UpsolvePageProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const copyTimer = useRef<number | undefined>(undefined);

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
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(copyTimer.current);
    };
  }, [onBack]);

  const copySample = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
    } catch {
      setCopied(null);
      return;
    }
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(null), 1600);
  };

  return (
    <div className="subpage upsolve-page">
      <SubpageNav onBack={onBack} exhibit="upsolve" />

      <main className="upsolve-set">
        {/* ---------------- Sheet 1: the statement ---------------- */}
        <article className="upsolve-sheet" aria-labelledby="upsolve-title">
          <RunningHead right="University of the Philippines" />

          <header className="upsolve-title">
            <div className="upsolve-title__text">
              <p className="upsolve-title__letter">Problem U</p>
              <h1 id="upsolve-title" className="upsolve-title__name">
                UPsolve
              </h1>
              <p className="upsolve-title__deck">
                Build. Compete. Pitch. Solve.
              </p>
            </div>
            <img
              className="upsolve-title__emblem"
              src={upsolveLogoImg}
              alt="UPsolve emblem"
            />
          </header>

          <dl className="upsolve-limits" aria-label="UPsolve summary">
            <div>
              <dt>Role</dt>
              <dd>Founder</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Coding, security, startups</dd>
            </div>
            <div>
              <dt>Arenas</dt>
              <dd>Hackathons, CP, Pitching, CTF</dd>
            </div>
            <div>
              <dt>Open tooling</dt>
              <dd>2 published projects</dd>
            </div>
          </dl>

          <section
            className="upsolve-part"
            aria-labelledby="upsolve-statement-heading"
          >
            <h2 id="upsolve-statement-heading" className="upsolve-vh">
              Statement
            </h2>
            <p>
              UPsolve is a student organisation I founded for coding, security
              and startup competitions. I started it so students at the
              University of the Philippines would have a home for teaming up,
              shipping projects, and entering contests. Our study tools and
              competitive programming material stay open on the web for anyone
              training with us.
            </p>
          </section>

          <section className="upsolve-part" aria-labelledby="upsolve-input">
            <h2 id="upsolve-input" className="upsolve-part__heading">
              Input
            </h2>
            <p>
              A team of students from the University of the Philippines, and
              one of the four arenas listed under Subtasks.
            </p>
          </section>

          <section className="upsolve-part" aria-labelledby="upsolve-output">
            <h2 id="upsolve-output" className="upsolve-part__heading">
              Output
            </h2>
            <p>
              Something that holds up: a working build, an algorithm that
              passes, a pitch that survives Q&amp;A, or a security challenge
              cracked.
            </p>
          </section>

          <section className="upsolve-part" aria-labelledby="upsolve-subtasks">
            <h2 id="upsolve-subtasks" className="upsolve-part__heading">
              Subtasks
            </h2>
            <table className="upsolve-subtasks">
              <caption className="upsolve-vh">
                The four arenas UPsolve competes in
              </caption>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Arena</th>
                  <th scope="col">Track</th>
                  <th scope="col">What it asks</th>
                </tr>
              </thead>
              <tbody>
                {SUBTASKS.map((s, i) => (
                  <tr key={s.arena}>
                    <td className="upsolve-subtasks__num">{i + 1}</td>
                    <th scope="row" className="upsolve-subtasks__arena">
                      {s.arena}
                    </th>
                    <td className="upsolve-subtasks__track">{s.track}</td>
                    <td className="upsolve-subtasks__desc">{s.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <Folio page={1} />
        </article>

        {/* ---------------- Sheet 2: samples, notes, files ---------------- */}
        <article
          className="upsolve-sheet"
          aria-label="Problem U, continued: samples, notes and attachments"
        >
          <RunningHead right="Problem U, continued" />

          <section className="upsolve-part" aria-labelledby="upsolve-samples">
            <h2 id="upsolve-samples" className="upsolve-part__heading">
              Samples
            </h2>

            {SAMPLES.map((sample, i) => {
              const n = i + 1;
              return (
                <div key={n} className="upsolve-sample">
                  {(['input', 'output'] as const).map((kind) => {
                    const id = `${kind}-${n}`;
                    const label = `Sample ${kind === 'input' ? 'Input' : 'Output'} ${n}`;
                    return (
                      <figure key={kind} className="upsolve-sample__cell">
                        <figcaption className="upsolve-sample__head">
                          <span>{label}</span>
                          <button
                            type="button"
                            className="upsolve-copy"
                            onClick={() => copySample(id, sample[kind])}
                            aria-label={`Copy ${label.toLowerCase()}`}
                          >
                            {copied === id ? 'Copied' : 'Copy'}
                          </button>
                        </figcaption>
                        <pre className="upsolve-sample__body">
                          {sample[kind]}
                        </pre>
                      </figure>
                    );
                  })}
                  <p className="upsolve-sample__note">
                    <span className="upsolve-sample__note-label">
                      Explanation {n}.
                    </span>{' '}
                    {sample.note}
                  </p>
                </div>
              );
            })}
            <p className="upsolve-vh" aria-live="polite">
              {copied ? 'Copied to clipboard' : ''}
            </p>
          </section>

          <section className="upsolve-part" aria-labelledby="upsolve-notes">
            <h2 id="upsolve-notes" className="upsolve-part__heading">
              Notes
            </h2>
            <ol className="upsolve-notes">
              <li>
                In competitive programming, to <em>upsolve</em> is to solve a
                problem after the contest is over.
              </li>
              <li>
                Everything we build for training is open. Both projects are
                attached below, with their source.
              </li>
              <li>
                The full organisation lives at{' '}
                <ExternalLink href="https://www.upsolve.study/">
                  upsolve.study
                </ExternalLink>
                .
              </li>
            </ol>
          </section>

          <section className="upsolve-part" aria-labelledby="upsolve-files">
            <h2 id="upsolve-files" className="upsolve-part__heading">
              Attachments
            </h2>
            <ul className="upsolve-files">
              {ATTACHMENTS.map((file) => (
                <li key={file.name} className="upsolve-file">
                  <div className="upsolve-file__path">
                    <ExternalLink
                      href={file.primaryUrl}
                      className="upsolve-link upsolve-link--mono"
                    >
                      {file.domain}
                    </ExternalLink>
                  </div>
                  <div className="upsolve-file__body">
                    <h3 className="upsolve-file__name">{file.name}</h3>
                    <p className="upsolve-file__kind">{file.kind}</p>
                    <p className="upsolve-file__desc">{file.desc}</p>
                    <p className="upsolve-file__src">
                      <span className="upsolve-file__src-label">Source</span>{' '}
                      <ExternalLink
                        href={file.repoUrl}
                        className="upsolve-link upsolve-link--mono"
                      >
                        github.com/{file.repo}
                      </ExternalLink>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <Folio page={2} />
        </article>
      </main>
    </div>
  );
}
