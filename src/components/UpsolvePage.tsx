import { useEffect, type ReactNode } from 'react';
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
    desc: '24 to 48 hours from an empty repo to a working demo.',
  },
  {
    arena: 'Pitching competitions',
    desc: 'Pitching a prototype to judges as a business. Problem framing, unit economics.',
  },
  {
    arena: 'Competitive programming',
    desc: 'ICPC-style problems against the clock. Graphs, DP, number theory.',
  },
  {
    arena: 'Capture the Flag',
    desc: 'Security contests: web exploitation, binary pwn, crypto, reverse engineering.',
  },
];

/** 1st semester, AY 2026–2027. One entry per contest, one line per team. */
const STANDINGS = [
  {
    contest: 'Enactus Philippines National Competition 2026',
    sub: 'Pitching. Khan Academy Education Impact Challenge',
    teams: [
      {
        team: 'UP Baguio',
        result: '2nd runner-up in the Top 4 Championship, ₱100,000 grant',
      },
    ],
  },
  {
    contest: 'DOST Cordi Inspire: Smart City & Governance Innovation Challenge',
    sub: 'Pitching. DOST Baguio-Benguet',
    teams: [
      { team: 'UPSolve', result: '2nd, Smart DRR & CCA, ₱5,000' },
      { team: 'The New Bugs', result: '2nd, Smart Governance, ₱5,000' },
      { team: 'Team Tanaw', result: '3rd, Smart Governance, ₱3,000' },
    ],
  },
  {
    contest: 'PLDT AI in 30 Hours',
    sub: 'Hackathon',
    teams: [
      { team: 'Team UP Solve', result: 'Top 10 national finalist' },
      { team: 'Team Manipulatorz', result: 'Top 10 national finalist' },
    ],
  },
  {
    contest: 'ASEAN AI Hackathon 2026',
    sub: 'Hackathon',
    teams: [{ team: 'Team UP-FLOW', result: 'Top 40, Smart City track' }],
  },
];

/** The two club projects, attached to the problem like files. */
const ATTACHMENTS = [
  {
    name: 'UPsolve Learn',
    kind: 'Main club project',
    domain: 'learn.upsolve.study',
    desc: 'Interactive study site for reviewing CS topics and practicing problem solving.',
    primaryUrl: 'https://learn.upsolve.study',
    repo: 'upsolve-org/learn.upsolve.study',
    repoUrl: 'https://github.com/upsolve-org/learn.upsolve.study',
  },
  {
    name: 'Competitive Programming Course',
    kind: 'ICPC prep',
    domain: 'comprog.upsolve.study',
    desc: 'Core algorithms, data structures and contest technique.',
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
      {'⁠'}
      <span className="upsolve-link__arrow" aria-hidden="true">
        ↗
      </span>
      <span className="upsolve-vh"> (opens in a new tab)</span>
    </a>
  );
}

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
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onBack]);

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
              alt="UPsolve logo"
            />
          </header>

          <dl className="upsolve-limits" aria-label="UPsolve at a glance">
            <div>
              <dt>Role</dt>
              <dd>Founder</dd>
            </div>
            <div>
              <dt>Site</dt>
              <dd>
                <ExternalLink href="https://www.upsolve.study/">
                  upsolve.study
                </ExternalLink>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <ExternalLink href="https://github.com/upsolve-org">
                  upsolve-org
                </ExternalLink>
              </dd>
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
              I founded UPsolve, a student competition and engineering group at
              the University of the Philippines. Members form teams and enter
              contests in four arenas.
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
                  <th scope="col">Format</th>
                </tr>
              </thead>
              <tbody>
                {SUBTASKS.map((s, i) => (
                  <tr key={s.arena}>
                    <td className="upsolve-subtasks__num">{i + 1}</td>
                    <th scope="row" className="upsolve-subtasks__arena">
                      {s.arena}
                    </th>
                    <td className="upsolve-subtasks__desc">{s.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="upsolve-part" aria-labelledby="upsolve-note">
            <h2 id="upsolve-note" className="upsolve-part__heading">
              Note
            </h2>
            <p>
              To <em>upsolve</em> is to solve a problem after the contest has
              ended.
            </p>
          </section>

          <Folio page={1} />
        </article>

        {/* ---------------- Sheet 2: standings, files ---------------- */}
        <article className="upsolve-sheet" aria-label="Problem U, page 2">
          <RunningHead right="Problem U, continued" />

          <section className="upsolve-part" aria-labelledby="upsolve-standings">
            <h2 id="upsolve-standings" className="upsolve-part__heading">
              Standings
            </h2>
            <p className="upsolve-standings__term">1st semester, AY 2026–2027</p>
            <table className="upsolve-standings">
              <caption className="upsolve-vh">
                UPsolve results, 1st semester, AY 2026–2027
              </caption>
              <thead>
                <tr>
                  <th scope="col">Contest</th>
                  <th scope="col">Team</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              {STANDINGS.map((c) => (
                <tbody key={c.contest}>
                  {c.teams.map((t, i) => (
                    <tr key={t.team}>
                      {i === 0 && (
                        <th
                          scope="rowgroup"
                          rowSpan={c.teams.length}
                          className="upsolve-standings__contest"
                        >
                          <span className="upsolve-standings__name">
                            {c.contest}
                          </span>
                          <span className="upsolve-standings__sub">
                            {c.sub}
                          </span>
                        </th>
                      )}
                      <td className="upsolve-standings__team">{t.team}</td>
                      <td className="upsolve-standings__result">{t.result}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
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
