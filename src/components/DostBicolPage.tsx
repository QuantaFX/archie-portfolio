import { useEffect, useState } from 'react';
import '../styles/pages/dost-bicol.css';
import { Lightbox } from './Lightbox';
import { SubpageNav } from './SubpageNav';
import dostLogoImg from '../assets/dost-logo.png';
import dost1Img from '../assets/dost-1.png';
import dost2Img from '../assets/dost-2.png';
import dost3Img from '../assets/dost-3.png';
import dost4Img from '../assets/dost-4.png';
import dost5Img from '../assets/dost-5.png';

interface DostBicolPageProps {
  onBack: () => void;
}

interface DostPhoto {
  id: string;
  frame: string;
  slug: string;
  src: string;
  alt: string;
  caption: string;
  orientation: 'landscape' | 'portrait';
  width: number;
  height: number;
}

const PHOTOS: DostPhoto[] = [
  {
    id: '16:124',
    frame: '01',
    slug: 'Booth',
    src: dost4Img,
    alt: 'Kids and students crowding around our booth table while two exhibitors run robots on the game mat',
    caption: 'Crowd at the table during a demo',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:123',
    frame: '02',
    slug: 'Demo table',
    src: dost3Img,
    alt: 'Two exhibitors, one on a laptop and one with a tape measure, at a table of competition robots on a game mat',
    caption: 'Setup at the demo table',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:122',
    frame: '03',
    slug: 'Pass',
    src: dost2Img,
    alt: 'Exhibitor pass on a blue lanyard, held up in the exhibition hall',
    caption: 'Exhibitor pass',
    orientation: 'portrait',
    width: 1536,
    height: 2048,
  },
  {
    id: '16:121',
    frame: '04',
    slug: 'Hall entrance',
    src: dost1Img,
    alt: 'DOST Bicol RSTW exhibition hall entrance with illuminated pillar displays for Sustainability, Wealth Protection, Wealth Creation, and Well-being',
    caption: 'Main hall entrance',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:125',
    frame: '05',
    slug: 'Plenary hall',
    src: dost5Img,
    alt: 'Empty auditorium stage and seats set up for the plenary',
    caption: 'Main auditorium',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
];

const LIGHTBOX_ITEMS = PHOTOS.map(({ src, alt, caption }) => ({
  src,
  alt,
  caption,
}));

export function DostBicolPage({ onBack }: DostBicolPageProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [fullColor, setFullColor] = useState(false);

  useEffect(() => {
    document.body.classList.remove('is-horizontal', 'is-vertical');
    document.body.classList.add('is-subpage');
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeIndex === null) {
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onBack]);

  const renderFrame = (
    idx: number,
    variant: 'lead' | 'contact' | 'portrait-inset' = 'contact',
  ) => {
    const photo = PHOTOS[idx];
    const isLead = variant === 'lead';

    return (
      <figure
        key={photo.id}
        className={`dost-figure dost-figure--${variant}`}
      >
        <div className="dost-frame-bar" aria-hidden="true">
          <span className="dost-frame-bar__num">Frame {photo.frame}</span>
          <span className="dost-frame-bar__slug">{photo.slug}</span>
        </div>

        <button
          type="button"
          className={`dost-frame dost-frame--${photo.orientation}`}
          data-node-id={photo.id}
          onClick={() => setActiveIndex(idx)}
          aria-label={`Open Frame ${photo.frame}: ${photo.caption}`}
        >
          <span className="dost-frame__media">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading={isLead ? 'eager' : 'lazy'}
              fetchPriority={isLead ? 'high' : undefined}
              decoding="async"
            />
          </span>
        </button>

        <figcaption className="dost-cutline">
          <span className="dost-cutline__num">{photo.frame}</span>
          <span className="dost-cutline__text">{photo.caption}</span>
        </figcaption>
      </figure>
    );
  };

  return (
    <div
      className="subpage dost-page"
      data-print-mode={fullColor ? 'color' : 'newsprint'}
    >
      <SubpageNav onBack={onBack} exhibit="dost-bicol" />

      <article className="dost-sheet">
        <header className="dost-masthead">
          <div className="dost-dateline">
            <span className="dost-dateline__item dost-dateline__item--edition">
              Robotics exhibitor
            </span>
            <span className="dost-dateline__item dost-dateline__item--center">
              Bicol Region
            </span>
            <span className="dost-dateline__item dost-dateline__item--date">
              2024
            </span>
          </div>

          <div className="dost-banner">
            <div className="dost-banner__main">
              <h1 className="dost-headline">
                DOST Bicol Regional Science, Technology, and Innovation Week
              </h1>
            </div>

            <div className="dost-banner__ear">
              <img
                className="dost-emblem"
                src={dostLogoImg}
                alt="2024 Bicol RSTW emblem"
                width={764}
                height={532}
              />
            </div>
          </div>
        </header>

        <section className="dost-front">
          <div className="dost-front__lead">{renderFrame(0, 'lead')}</div>

          <div className="dost-front__story">
            <div className="dost-story-head">
              <h2 className="dost-story-head__title">At the booth</h2>
            </div>

            <div className="dost-columns">
              <p className="dost-copy dost-copy--lead">
                I was invited to exhibit our competition robots. We ran them
                live on a game mat and showed students, teachers and visitors
                how they were built and programmed.
              </p>
            </div>

            <nav className="dost-index" aria-label="Photos">
              <span className="dost-index__label">Photos</span>
              <ol className="dost-index__list">
                {PHOTOS.map((photo, idx) => (
                  <li key={photo.id} className="dost-index__item">
                    <button
                      type="button"
                      className="dost-index__btn"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Open Frame ${photo.frame}: ${photo.caption}`}
                    >
                      <span className="dost-index__num">{photo.frame}</span>
                      <span className="dost-index__slug">{photo.slug}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        <section
          className="dost-contact"
          aria-labelledby="dost-contact-heading"
        >
          <div className="dost-contact__header">
            <div className="dost-contact__title-group">
              <h2 id="dost-contact-heading" className="dost-contact__title">
                Contact sheet
              </h2>
            </div>

            <div
              className="dost-print-toggle"
              role="group"
              aria-label="Photo color"
            >
              <button
                type="button"
                className={`dost-print-toggle__btn${!fullColor ? ' is-active' : ''}`}
                aria-pressed={!fullColor}
                onClick={() => setFullColor(false)}
              >
                Newsprint
              </button>
              <button
                type="button"
                className={`dost-print-toggle__btn${fullColor ? ' is-active' : ''}`}
                aria-pressed={fullColor}
                onClick={() => setFullColor(true)}
              >
                Full color
              </button>
            </div>
          </div>

          <div className="dost-strip dost-strip--paired">
            <div className="dost-strip__cell">{renderFrame(1, 'contact')}</div>
            <div className="dost-strip__cell">
              {renderFrame(2, 'portrait-inset')}
            </div>
          </div>

          <div className="dost-strip dost-strip--even">
            <div className="dost-strip__cell">{renderFrame(3, 'contact')}</div>
            <div className="dost-strip__cell">{renderFrame(4, 'contact')}</div>
          </div>
        </section>
      </article>

      <Lightbox
        items={LIGHTBOX_ITEMS}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
        label="Frame"
      />
    </div>
  );
}
