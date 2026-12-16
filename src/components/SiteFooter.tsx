import type { ExhibitRoute } from '../App';
import { PROFILE } from '../data/journalData';

interface SiteFooterProps {
  activeRoute?: ExhibitRoute | 'entry';
  onGoHome: () => void;
  onOpenExhibit: (target: ExhibitRoute) => void;
}

export function SiteFooter({
  activeRoute,
  onGoHome,
  onOpenExhibit,
}: SiteFooterProps) {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <button
            type="button"
            className="site-footer__name"
            onClick={onGoHome}
          >
            ARCHIE JUNIO
          </button>
          <p className="site-footer__meta">
            {PROFILE.education} · {PROFILE.scholarships}
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Exhibits">
          <button
            type="button"
            className={`site-footer__item${activeRoute === 'upsolve' ? ' is-current' : ''}`}
            onClick={() => onOpenExhibit('upsolve')}
          >
            UPsolve
          </button>
          <button
            type="button"
            className={`site-footer__item${activeRoute === 'jane-street' ? ' is-current' : ''}`}
            onClick={() => onOpenExhibit('jane-street')}
          >
            Jane Street
          </button>
          <button
            type="button"
            className={`site-footer__item${activeRoute === 'dost-bicol' ? ' is-current' : ''}`}
            onClick={() => onOpenExhibit('dost-bicol')}
          >
            DOST Bicol
          </button>
          <button
            type="button"
            className={`site-footer__item${activeRoute === 'makex' ? ' is-current' : ''}`}
            onClick={() => onOpenExhibit('makex')}
          >
            MakeX
          </button>
          <button
            type="button"
            className={`site-footer__item${activeRoute === 'science-without-borders' ? ' is-current' : ''}`}
            onClick={() => onOpenExhibit('science-without-borders')}
          >
            Science Without Borders
          </button>
        </nav>

        <div className="site-footer__socials" aria-label="Social media and contact">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__social"
            aria-label="Archie Junio on LinkedIn"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__social"
            aria-label="QuantaFX on GitHub"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="site-footer__social"
            aria-label="Email Archie Junio"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 7L2 7" />
            </svg>
            <span>Email</span>
          </a>

          <a
            href="/Archie_Junio_Resume.pdf"
            download="Archie_Junio_Resume.pdf"
            className="site-footer__social"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            <span>Resume</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
