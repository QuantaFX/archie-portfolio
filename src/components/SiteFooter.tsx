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
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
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
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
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
              strokeWidth="2"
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
            <span>Resume ↓</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
