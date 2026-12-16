import type { ExhibitRoute } from '../App';
import { PROFILE } from '../data/journalData';

interface SiteFooterProps {
  activeRoute?: ExhibitRoute | 'entry';
  onGoHome: () => void;
  onOpenExhibit: (target: ExhibitRoute) => void;
}

const EXHIBIT_LINKS: { route: ExhibitRoute; label: string }[] = [
  { route: 'upsolve', label: 'UPsolve' },
  { route: 'jane-street', label: 'Jane Street' },
  { route: 'dost-bicol', label: 'DOST Bicol' },
  { route: 'makex', label: 'MakeX' },
  { route: 'science-without-borders', label: 'Science Without Borders' },
];

export function SiteFooter({
  activeRoute,
  onGoHome,
  onOpenExhibit,
}: SiteFooterProps) {
  const educationLine = PROFILE.education.replace(' · ', ', ');

  return (
    <footer className="site-footer" aria-label="Colophon">
      <div className="site-footer__inner">
        <div className="site-footer__colophon">
          <button
            type="button"
            className="site-footer__name"
            onClick={onGoHome}
          >
            Archie Junio
          </button>
          <p className="site-footer__meta">{educationLine}</p>
          <p className="site-footer__meta site-footer__meta--muted">
            {PROFILE.scholarships}
          </p>
        </div>

        <nav className="site-footer__group" aria-label="Exhibits">
          <p className="site-footer__heading">Index</p>
          <ul className="site-footer__list">
            {EXHIBIT_LINKS.map(({ route, label }) => {
              const isCurrent = activeRoute === route;
              return (
                <li key={route}>
                  <button
                    type="button"
                    className={`site-footer__item${isCurrent ? ' is-current' : ''}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => onOpenExhibit(route)}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-footer__group" aria-label="Contact and links">
          <p className="site-footer__heading">Elsewhere</p>
          <ul className="site-footer__list">
            <li>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link"
                aria-label="Archie Junio on LinkedIn"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link"
                aria-label="QuantaFX on GitHub"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={`mailto:${PROFILE.email}`}
                className="site-footer__link"
                aria-label="Email Archie Junio"
              >
                {PROFILE.email}
              </a>
            </li>
            <li>
              <a
                href="/Archie_Junio_Resume.pdf"
                download="Archie_Junio_Resume.pdf"
                className="site-footer__link"
              >
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
