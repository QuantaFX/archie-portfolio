import { useEffect } from 'react';
import { JOURNAL_ENTRIES, PROFILE, type JournalEntry } from '../data/journalData';
import { SubpageNav } from './SubpageNav';
import '../styles/pages/work-entry.css';

interface EntryDetailPageProps {
  entry: JournalEntry;
  onBack: () => void;
}

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

function splitFindingLead(text: string): { lead: string; rest: string } | null {
  const match = text.match(/^([^:]+:)\s+(.+)$/);
  if (!match) return null;
  return { lead: match[1], rest: match[2] };
}

export function EntryDetailPage({ entry, onBack }: EntryDetailPageProps) {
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
  }, [onBack, entry.slug]);

  const entryIndex = JOURNAL_ENTRIES.findIndex((item) => item.slug === entry.slug);
  const indexNumber = formatIndex(entryIndex >= 0 ? entryIndex : 0);
  const totalNumber = String(JOURNAL_ENTRIES.length).padStart(2, '0');
  const categoryLabel = entry.category.replace(' · ', ' / ');
  const hasReference = Boolean(entry.linkUrl && entry.linkLabel);
  const findingsCountLabel =
    entry.highlights.length === 1
      ? '1 entry'
      : `${entry.highlights.length} entries`;

  return (
    <div className="subpage work-entry">
      <SubpageNav
        onBack={onBack}
        work={{ index: entryIndex + 1, total: JOURNAL_ENTRIES.length }}
      />

      <main className="we-report">
        <article className="we-sheet">
          <header className="we-cover we-grid">
            <div className="we-cover__rail">
              <div className="we-cover__mobile-bar">
                <p className="we-index-figure" aria-label={`Record ${indexNumber}`}>
                  {indexNumber}
                </p>
                <p className="we-classification we-classification--mobile">
                  <span>Project record</span>
                  <span className="we-classification__slug">{entry.slug}</span>
                </p>
              </div>

              <dl className="we-cover__dossier" aria-label="Record details">
                <div className="we-dossier__row">
                  <dt className="we-dossier__term">Record</dt>
                  <dd className="we-dossier__value">
                    {indexNumber} / {totalNumber}
                  </dd>
                </div>
                <div className="we-dossier__row">
                  <dt className="we-dossier__term">Field</dt>
                  <dd className="we-dossier__value">{categoryLabel}</dd>
                </div>
                <div className="we-dossier__row">
                  <dt className="we-dossier__term">Year</dt>
                  <dd className="we-dossier__value">{entry.year}</dd>
                </div>
                {entry.location && (
                  <div className="we-dossier__row">
                    <dt className="we-dossier__term">Location</dt>
                    <dd className="we-dossier__value">{entry.location}</dd>
                  </div>
                )}
                <div className="we-dossier__row">
                  <dt className="we-dossier__term">Author</dt>
                  <dd className="we-dossier__value">{PROFILE.fullName}</dd>
                </div>
              </dl>
            </div>

            <div className="we-cover__main">
              <p className="we-classification we-classification--desktop">
                <span>Project record</span>
                <span className="we-classification__slug">
                  work / {entry.slug}
                </span>
              </p>

              <h1 className="we-title">{entry.title}</h1>

              <div className="we-result">
                <span className="we-result__label">Result</span>
                <p className="we-result__value">{entry.subtitle}</p>
              </div>
            </div>
          </header>

          <section className="we-band we-grid" aria-labelledby="we-abstract-heading">
            <div className="we-rail-head">
              <h2 id="we-abstract-heading" className="we-rail-heading">
                <span className="we-rail-num" aria-hidden="true">
                  01
                </span>
                <span>Abstract</span>
              </h2>
            </div>

            <div className="we-band__content">
              <p className="we-abstract">{entry.summary}</p>

              <div className="we-keywords">
                <span className="we-keywords__label">Keywords</span>
                <ul className="we-keywords__list" aria-label="Tools and focus">
                  {entry.stack.map((item) => (
                    <li key={item} className="we-keywords__item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="we-band we-grid" aria-labelledby="we-findings-heading">
            <div className="we-rail-head">
              <h2 id="we-findings-heading" className="we-rail-heading">
                <span className="we-rail-num" aria-hidden="true">
                  02
                </span>
                <span>Findings</span>
              </h2>
              <span className="we-rail-meta">{findingsCountLabel}</span>
            </div>

            <div className="we-band__content">
              <ol className="we-findings">
                {entry.highlights.map((item, i) => {
                  const split = splitFindingLead(item);
                  return (
                    <li key={item} className="we-finding">
                      <span className="we-finding__num" aria-hidden="true">
                        2.{i + 1}
                      </span>
                      <p className="we-finding__text">
                        {split ? (
                          <>
                            <span className="we-finding__lead">{split.lead}</span>{' '}
                            {split.rest}
                          </>
                        ) : (
                          item
                        )}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {hasReference && entry.linkUrl && entry.linkLabel && (
            <section className="we-band we-grid" aria-labelledby="we-refs-heading">
              <div className="we-rail-head">
                <h2 id="we-refs-heading" className="we-rail-heading">
                  <span className="we-rail-num" aria-hidden="true">
                    03
                  </span>
                  <span>References</span>
                </h2>
              </div>

              <div className="we-band__content">
                <ol className="we-refs">
                  <li className="we-ref">
                    <span className="we-ref__num" aria-hidden="true">
                      [1]
                    </span>
                    <a
                      className="we-ref__link"
                      href={entry.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="we-ref__title-row">
                        <span className="we-ref__label">
                          {entry.linkLabel.replace(/\s*↗$/, '')}
                        </span>
                        <span className="we-ref__arrow" aria-hidden="true">
                          ↗
                        </span>
                      </span>
                      <span className="we-ref__url">
                        {formatDisplayUrl(entry.linkUrl)}
                      </span>
                    </a>
                  </li>
                </ol>
              </div>
            </section>
          )}

          <footer className="we-directory we-grid" aria-labelledby="we-index-heading">
            <div className="we-rail-head">
              <h2 id="we-index-heading" className="we-rail-heading">
                <span className="we-rail-num" aria-hidden="true">
                  —
                </span>
                <span>Record index</span>
              </h2>
              <span className="we-rail-meta">
                {JOURNAL_ENTRIES.length} records
              </span>
            </div>

            <nav className="we-band__content" aria-label="Project records">
              <ol className="we-index-list">
                {JOURNAL_ENTRIES.map((item, i) => {
                  const isCurrent = item.slug === entry.slug;
                  const num = formatIndex(i);
                  return (
                    <li key={item.slug} className="we-index-item">
                      {isCurrent ? (
                        <div
                          className="we-index-row is-current"
                          aria-current="page"
                        >
                          <span className="we-index-row__num">{num}</span>
                          <span className="we-index-row__title">{item.title}</span>
                          <span className="we-index-row__year">{item.year}</span>
                        </div>
                      ) : (
                        <a
                          className="we-index-row"
                          href={`#/work/${item.slug}`}
                        >
                          <span className="we-index-row__num">{num}</span>
                          <span className="we-index-row__title">{item.title}</span>
                          <span className="we-index-row__year">{item.year}</span>
                        </a>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </footer>
        </article>
      </main>
    </div>
  );
}
