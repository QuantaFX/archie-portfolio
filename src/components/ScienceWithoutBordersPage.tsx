import { useEffect, useState } from 'react';
import swbLogoImg from '../assets/swb-logo.png';
import swbArtworkImg from '../assets/swb-artwork.png';
import swbWipImg from '../assets/swb-wip.png';

interface ScienceWithoutBordersPageProps {
  onBack: () => void;
}

const FINALIST_URL =
  'https://www.livingoceansfoundation.org/announcing-the-winners-of-the-peoples-choice-award-in-the-2023-science-without-borders-challenge';

const FRAMES = [
  {
    id: '16:126',
    src: swbArtworkImg,
    alt: 'Colored pencil artwork of a sea turtle eye for Science Without Borders Challenge 2023',
    caption: 'Final submission for the 2023 Science Without Borders Challenge (Top 15 Finalist)',
  },
  {
    id: '16:138',
    src: swbWipImg,
    alt: 'Studio desk view showing colored pencils and artwork in progress',
    caption: 'Desk progress shot while layering colored pencil details',
  },
];

export function ScienceWithoutBordersPage({
  onBack,
}: ScienceWithoutBordersPageProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    document.body.classList.remove('is-horizontal', 'is-vertical');
    document.body.classList.add('is-subpage');
    window.scrollTo({ top: 0 });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeIndex !== null) {
          setActiveIndex(null);
        } else {
          onBack();
        }
      } else if (activeIndex !== null && e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % FRAMES.length,
        );
      } else if (activeIndex !== null && e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + FRAMES.length) % FRAMES.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onBack]);

  return (
    <div className="subpage">
      <nav className="subpage__nav">
        <button type="button" className="subpage__back" onClick={onBack}>
          ← Back to Journal
        </button>
      </nav>

      <header className="subpage__header">
        <div className="subpage__logo-lockup subpage__logo-lockup--swb">
          <img
            src={swbLogoImg}
            alt="Khaled bin Sultan Living Oceans Foundation"
          />
        </div>
        <div className="subpage__meta">
          <p className="subpage__kicker">
            Science Without Borders® Challenge · 2023
          </p>
          <p className="subpage__desc">
            Named <strong>Top 15 Finalist out of 1,200+</strong> international
            submissions in the Khaled bin Sultan Living Oceans Foundation’s
            annual ocean conservation art competition.
          </p>
          <div className="tag-row tag-row--compact">
            <span className="tag-pill">Top 15 / 1,200+</span>
            <span className="tag-pill">Colored Pencil</span>
            <span className="tag-pill">Ocean Conservation</span>
          </div>
          <div className="swb-actions">
            <a
              className="entry-detail__cta"
              href={FINALIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-node-id="16:140"
            >
              Official Finalist Feature ↗
            </a>
          </div>
        </div>
      </header>

      <section
        className="swb-gallery"
        aria-label="Science Without Borders artwork showcase"
      >
        {FRAMES.map((frame, idx) => (
          <figure key={frame.id} className="swb-figure">
            <button
              type="button"
              className="polaroid-frame swb-frame"
              data-node-id={frame.id}
              onClick={() => setActiveIndex(idx)}
            >
              <img src={frame.src} alt={frame.alt} />
            </button>
            <figcaption className="swb-figure__caption">
              {frame.caption}
            </figcaption>
          </figure>
        ))}
      </section>

      {activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={FRAMES[activeIndex].caption}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close artwork"
          >
            ×
          </button>

          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--prev"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + FRAMES.length) % FRAMES.length,
              );
            }}
            aria-label="Previous image"
          >
            ←
          </button>

          <div
            className="lightbox__stage"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              className="lightbox__img"
              src={FRAMES[activeIndex].src}
              alt={FRAMES[activeIndex].alt}
            />
            <p className="lightbox__caption">
              {FRAMES[activeIndex].caption} ({activeIndex + 1} / {FRAMES.length})
            </p>
          </div>

          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % FRAMES.length);
            }}
            aria-label="Next image"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
