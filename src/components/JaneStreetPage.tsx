import { useEffect, useState } from 'react';
import janeStreetLogoSvg from '../assets/jane-street-logo.svg';
import janeStreet1Img from '../assets/jane-street-1.png';
import janeStreet2Img from '../assets/jane-street-2.png';
import janeStreet3Img from '../assets/jane-street-3.png';
import janeStreet4Img from '../assets/jane-street-4.png';

interface JaneStreetPageProps {
  onBack: () => void;
}

const PHOTOS = [
  {
    id: '4:29',
    src: janeStreet1Img,
    alt: 'Hong Kong skyline and elevated walkways near Central',
    caption: 'Central, Hong Kong — Skyscrapers & walkways',
    orientation: 'portrait' as const,
    tilt: 'left' as const,
  },
  {
    id: '4:30',
    src: janeStreet2Img,
    alt: 'Jane Street SEE blue merch, notebook, and water bottle',
    caption: 'Jane Street SEE — Swag & event keepsakes',
    orientation: 'landscape' as const,
    tilt: 'right' as const,
  },
  {
    id: '4:78',
    src: janeStreet3Img,
    alt: 'Victoria Harbour waterfront panorama in Hong Kong',
    caption: 'Victoria Harbour — Afternoon across the water',
    orientation: 'landscape' as const,
    tilt: 'left' as const,
  },
  {
    id: '4:79',
    src: janeStreet4Img,
    alt: 'Curved glass skyscraper architecture in Hong Kong',
    caption: 'Hong Kong — Architectural study',
    orientation: 'portrait' as const,
    tilt: 'right' as const,
  },
];

export function JaneStreetPage({ onBack }: JaneStreetPageProps) {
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
          prev === null ? null : (prev + 1) % PHOTOS.length,
        );
      } else if (activeIndex !== null && e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + PHOTOS.length) % PHOTOS.length,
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
        <div className="subpage__logo-lockup">
          <img src={janeStreetLogoSvg} alt="Jane Street" />
        </div>
        <div className="subpage__meta">
          <p className="subpage__kicker">
            SEE Program · SWE Track · Hong Kong SAR · 2026
          </p>
          <p className="subpage__desc">
            Selected as 1 of 20 students across the APAC region to attend Jane
            Street’s exploratory program in Hong Kong, studying functional
            programming in OCaml and engineering workflows across Quantitative
            Trading, AI/ML, and Internal Tools.
          </p>
          <div className="tag-row tag-row--compact">
            <span className="tag-pill">OCaml</span>
            <span className="tag-pill">Quantitative Trading</span>
            <span className="tag-pill">AI/ML</span>
            <span className="tag-pill">Internal Tools</span>
          </div>
        </div>
      </header>

      <section className="polaroid-collage" aria-label="Jane Street photo gallery">
        <div className="polaroid-col">
          <button
            type="button"
            className="polaroid-frame polaroid-frame--portrait polaroid-frame--tilt-left"
            data-node-id={PHOTOS[0].id}
            onClick={() => setActiveIndex(0)}
          >
            <img src={PHOTOS[0].src} alt={PHOTOS[0].alt} />
          </button>

          <button
            type="button"
            className="polaroid-frame polaroid-frame--landscape polaroid-frame--tilt-left"
            data-node-id={PHOTOS[2].id}
            onClick={() => setActiveIndex(2)}
          >
            <img src={PHOTOS[2].src} alt={PHOTOS[2].alt} />
          </button>
        </div>

        <div className="polaroid-col">
          <button
            type="button"
            className="polaroid-frame polaroid-frame--landscape polaroid-frame--tilt-right"
            data-node-id={PHOTOS[1].id}
            onClick={() => setActiveIndex(1)}
          >
            <img src={PHOTOS[1].src} alt={PHOTOS[1].alt} />
          </button>

          <button
            type="button"
            className="polaroid-frame polaroid-frame--portrait polaroid-frame--tilt-right"
            data-node-id={PHOTOS[3].id}
            onClick={() => setActiveIndex(3)}
          >
            <img src={PHOTOS[3].src} alt={PHOTOS[3].alt} />
          </button>
        </div>
      </section>

      {activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={PHOTOS[activeIndex].caption}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close photo"
          >
            ×
          </button>

          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--prev"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + PHOTOS.length) % PHOTOS.length,
              );
            }}
            aria-label="Previous photo"
          >
            ←
          </button>

          <div
            className="lightbox__stage"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              className="lightbox__img"
              src={PHOTOS[activeIndex].src}
              alt={PHOTOS[activeIndex].alt}
            />
            <p className="lightbox__caption">
              {PHOTOS[activeIndex].caption} ({activeIndex + 1} / {PHOTOS.length})
            </p>
          </div>

          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % PHOTOS.length);
            }}
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
