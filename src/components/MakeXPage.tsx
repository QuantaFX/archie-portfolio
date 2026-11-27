import { useEffect, useState } from 'react';
import makexLogoImg from '../assets/makex-logo.png';
import makex1Img from '../assets/makex-1.png';
import makex2Img from '../assets/makex-2.png';
import makex3Img from '../assets/makex-3.png';
import makex4Img from '../assets/makex-4.png';
import makex5Img from '../assets/makex-5.png';
import { InteractiveNotebook } from './InteractiveNotebook';

interface MakeXPageProps {
  onBack: () => void;
}

const PHOTOS = [
  {
    id: '14:104',
    src: makex1Img,
    alt: 'D’Artagnan competition robot chassis and vertical lift mechanism',
    caption: 'D’Artagnan robot chassis and lift stack',
    layout: 'pair' as const,
  },
  {
    id: '14:105',
    src: makex2Img,
    alt: 'MakeX World Robotics Competition championship award plaque',
    caption: 'MakeX Energy Innovator award',
    layout: 'pair' as const,
  },
  {
    id: '15:107',
    src: makex3Img,
    alt: 'Philippine MakeX robotics team in jerseys during competition',
    caption: 'PSHS-BRC delegation at MakeX',
    layout: 'wide-crop' as const,
  },
  {
    id: '16:108',
    src: makex4Img,
    alt: 'Autonomous competition robot undergoing bench testing and calibration',
    caption: 'Pit tuning and autonomous run checks',
    layout: 'wide' as const,
  },
  {
    id: '16:111',
    src: makex5Img,
    alt: 'Makeblock Philippines Team delegates holding banner at World Finals',
    caption: 'Representing the Philippines at World Finals in China',
    layout: 'wide' as const,
  },
];

export function MakeXPage({ onBack }: MakeXPageProps) {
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

      <header className="subpage__header subpage__header--wide">
        <div className="subpage__logo-lockup subpage__logo-lockup--makex">
          <img src={makexLogoImg} alt="MakeX Challenge Energy Innovator" />
        </div>
        <div className="subpage__meta">
          <p className="subpage__kicker">
            MakeX World Robotics Competition · 2023 · Philippine Team
          </p>
          <p className="subpage__desc">
            Captained our 4-person robotics team (Team D’Artagnan, X23500001) to
            win the Philippine National Championship and represent the
            Philippines at the World Finals in China. Handled closed-loop
            autonomous navigation, sensor fusion, and match control code.
          </p>
          <div className="tag-row tag-row--compact">
            <span className="tag-pill">National Champion</span>
            <span className="tag-pill">World Finals · China</span>
            <span className="tag-pill">C++ / Embedded C</span>
            <span className="tag-pill">PID Control</span>
          </div>
        </div>
      </header>

      {/* INTERACTIVE 24-PAGE ENGINEERING NOTEBOOK */}
      <InteractiveNotebook />

      {/* COMPETITION PHOTO GALLERY (Figma 14:104 .. 16:111) */}
      <section className="makex-gallery" aria-label="MakeX competition photos">
        <p className="gallery-section-label">Field &amp; Competition Archive · 05 Frames</p>

        <div className="makex-gallery__pair">
          {[0, 1].map((idx) => (
            <button
              key={PHOTOS[idx].id}
              type="button"
              className="polaroid-frame polaroid-frame--portrait"
              data-node-id={PHOTOS[idx].id}
              onClick={() => setActiveIndex(idx)}
            >
              <img src={PHOTOS[idx].src} alt={PHOTOS[idx].alt} />
            </button>
          ))}
        </div>

        <div className="makex-gallery__stack">
          {[2, 3, 4].map((idx) => (
            <button
              key={PHOTOS[idx].id}
              type="button"
              className={`polaroid-frame makex-gallery__wide${idx === 2 ? ' makex-gallery__wide--cropped' : ''}`}
              data-node-id={PHOTOS[idx].id}
              onClick={() => setActiveIndex(idx)}
            >
              <img src={PHOTOS[idx].src} alt={PHOTOS[idx].alt} />
            </button>
          ))}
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
