import { useEffect } from 'react';
import { JOURNAL_ENTRIES, type JournalEntry } from '../data/journalData';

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
  const entryNo =
    entryIndex >= 0 ? String(entryIndex + 1).padStart(2, '0') : null;
  const totalEntries = String(JOURNAL_ENTRIES.length).padStart(2, '0');
  const categoryLabel = entry.category.replace(' · ', ' / ');
  const yearPlace = entry.location
    ? `${entry.year}, ${entry.location}`
    : entry.year;

  return (
    <div className="subpage">
      <nav className="subpage__nav" aria-label="Breadcrumb">
        <button type="button" className="subpage__back" onClick={onBack}>
          <span aria-hidden="true">←</span>
          <span>Journal</span>
        </button>
        {entryNo && (
          <span className="subpage__folio">
            Catalogue {entryNo} / {totalEntries}
          </span>
        )}
      </nav>

      <article className="entry-detail">
        <header className="entry-detail__header">
          <h1 className="entry-detail__title">{entry.title}</h1>
          <div className="entry-detail__dateline">
            <span className="entry-detail__year-place">{yearPlace}</span>
            <span className="entry-detail__category">{categoryLabel}</span>
          </div>
          <p className="entry-detail__summary">{entry.summary}</p>
        </header>

        <section className="entry-detail__section" aria-label="Highlights">
          <h2 className="entry-detail__section-label">Notes</h2>
          <ol className="entry-detail__highlights">
            {entry.highlights.map((item, i) => (
              <li key={item} className="entry-detail__highlight-item">
                <span className="entry-detail__highlight-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <dl className="entry-detail__specs">
          <div className="entry-detail__spec-row">
            <dt className="entry-detail__spec-term">Tools &amp; focus</dt>
            <dd className="entry-detail__spec-value">
              {entry.stack.join(', ')}
            </dd>
          </div>

          {entry.linkUrl && entry.linkLabel && (
            <div className="entry-detail__spec-row">
              <dt className="entry-detail__spec-term">Link</dt>
              <dd className="entry-detail__spec-value">
                <a
                  className="entry-detail__link"
                  href={entry.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {entry.linkLabel}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </article>
    </div>
  );
}
