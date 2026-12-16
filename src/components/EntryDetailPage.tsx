import { useEffect } from 'react';
import { JOURNAL_ENTRIES, type JournalEntry } from '../data/journalData';
import { SubpageNav } from './SubpageNav';

interface EntryDetailPageProps {
  entry: JournalEntry;
  onBack: () => void;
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
  }, [onBack]);

  const entryIndex = JOURNAL_ENTRIES.findIndex((item) => item.slug === entry.slug);
  const categoryLabel = entry.category.replace(' · ', ' / ');
  const yearPlace = entry.location
    ? `${entry.location}, ${entry.year}`
    : entry.year;

  return (
    <div className="subpage entry-detail">
      <SubpageNav
        onBack={onBack}
        work={{ index: entryIndex + 1, total: JOURNAL_ENTRIES.length }}
      />

      <article className="entry-detail__body">
        <header className="sp-masthead">
          <p className="sp-context">
            <span>{categoryLabel}</span>
            <span className="sp-context__date">{yearPlace}</span>
          </p>
          <h1 className="sp-title">{entry.title}</h1>
          <p className="sp-standfirst">{entry.summary}</p>
        </header>

        <section className="sp-section" aria-labelledby="entry-notes-heading">
          <div className="sp-section-head">
            <h2 id="entry-notes-heading" className="sp-section-title">
              Notes
            </h2>
          </div>
          <ol className="entry-detail__highlights">
            {entry.highlights.map((item, i) => (
              <li key={item} className="entry-detail__highlight-item">
                <span className="sp-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <dl className="sp-specs entry-detail__specs">
          <div className="sp-specs__row">
            <dt className="sp-term">Tools &amp; focus</dt>
            <dd className="sp-value">{entry.stack.join(', ')}</dd>
          </div>

          {entry.linkUrl && entry.linkLabel && (
            <div className="sp-specs__row">
              <dt className="sp-term">Link</dt>
              <dd className="sp-value">
                <a
                  className="sp-link"
                  href={entry.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{entry.linkLabel.replace(/\s*↗$/, '')}</span>
                  <span className="sp-link__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </dd>
            </div>
          )}
        </dl>
      </article>
    </div>
  );
}
