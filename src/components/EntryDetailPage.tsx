import { useEffect } from 'react';
import type { JournalEntry } from '../data/journalData';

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

  return (
    <div className="subpage">
      <nav className="subpage__nav">
        <button type="button" className="subpage__back" onClick={onBack}>
          ← Back to Journal
        </button>
      </nav>

      <article className="entry-detail">
        <p className="subpage__kicker">
          {entry.category} · {entry.year}
          {entry.location ? ` · ${entry.location}` : ''}
        </p>

        <h1 className="entry-detail__title">{entry.title}</h1>
        <p className="entry-detail__summary">{entry.summary}</p>

        <ul className="entry-detail__highlights">
          {entry.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="tag-row" aria-label="Technologies and focus areas">
          {entry.stack.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>

        {entry.linkUrl && entry.linkLabel && (
          <div className="entry-detail__actions">
            <a
              className="entry-detail__cta"
              href={entry.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {entry.linkLabel}
            </a>
          </div>
        )}
      </article>
    </div>
  );
}
