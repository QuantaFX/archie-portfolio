import { useEffect, useState } from 'react';
import dostLogoImg from '../assets/dost-logo.png';
import dost1Img from '../assets/dost-1.png';
import dost2Img from '../assets/dost-2.png';
import dost3Img from '../assets/dost-3.png';
import dost4Img from '../assets/dost-4.png';
import dost5Img from '../assets/dost-5.png';

interface DostBicolPageProps {
  onBack: () => void;
}

const PHOTOS = [
  {
    id: '16:121',
    src: dost1Img,
    alt: 'DOST Bicol RSTW exhibition hall entrance and Wealth Protection booth',
    caption: 'DOST Bicol RSTW 2024 main exhibition hall',
    orientation: 'landscape' as const,
  },
  {
    id: '16:122',
    src: dost2Img,
    alt: 'Robotics exhibitor badge at DOST Bicol RSTW 2024',
    caption: 'Robotics Exhibitor pass at RSTW',
    orientation: 'portrait' as const,
  },
  {
    id: '16:123',
    src: dost3Img,
    alt: 'Live autonomous robot demonstration table with students and visitors',
    caption: 'Live robot demos at the booth',
    orientation: 'landscape' as const,
  },
  {
    id: '16:125',
    src: dost5Img,
    alt: 'Hands-on robotics workshop and assembly session at the exhibition booth',
    caption: 'Hardware build and troubleshooting table',
    orientation: 'landscape' as const,
  },
  {
    id: '16:124',
    src: dost4Img,
    alt: 'Main auditorium stage during DOST Bicol RSTW 2024 plenary program',
    caption: 'DOST Bicol RSTW 2024 main auditorium',
    orientation: 'landscape' as const,
  },
];

export function DostBicolPage({ onBack }: DostBicolPageProps) {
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
        <div className="subpage__logo-lockup subpage__logo-lockup--dost">
          <img src={dostLogoImg} alt="2024 Bicol RSTW" />
        </div>
        <div className="subpage__meta">
          <p className="subpage__kicker">
            DOST Bicol RSTW · 2024 · Robotics Exhibitor
          </p>
          <p className="subpage__desc">
            Invited as a Robotics Exhibitor for the DOST Bicol Regional Science,
            Technology, and Innovation Week. Demoed our competition robots live
            to students, teachers, and visitors across the region.
          </p>
          <div className="tag-row tag-row--compact">
            <span className="tag-pill">DOST Bicol</span>
            <span className="tag-pill">Robotics Exhibitor</span>
            <span className="tag-pill">Hardware Demo</span>
            <span className="tag-pill">STEM Outreach</span>
          </div>
        </div>
      </header>

      <section
        className="dost-gallery"
        aria-label="DOST Bicol RSTW 2024 photo gallery"
      >
        <div className="dost-gallery__hero-pair">
          <button
            type="button"
            className="polaroid-frame polaroid-frame--landscape polaroid-frame--tilt-left"
            data-node-id={PHOTOS[0].id}
            onClick={() => setActiveIndex(0)}
          >
            <img src={PHOTOS[0].src} alt={PHOTOS[0].alt} />
          </button>

          <button
            type="button"
            className="polaroid-frame polaroid-frame--portrait polaroid-frame--tilt-right"
            data-node-id={PHOTOS[1].id}
            onClick={() => setActiveIndex(1)}
          >
            <img src={PHOTOS[1].src} alt={PHOTOS[1].alt} />
          </button>
        </div>

        <div className="dost-gallery__stack">
          {[2, 3, 4].map((idx) => (
            <button
              key={PHOTOS[idx].id}
              type="button"
              className="polaroid-frame polaroid-frame--landscape"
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
