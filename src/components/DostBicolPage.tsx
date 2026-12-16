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
    slug: 'Live booth',
    src: dost4Img,
    alt: 'Students and visitors crowded around the robotics booth watching a live demonstration of competition robots on the game mat',
    caption:
      'Live robot demonstrations with students and visitors gathered around the booth table',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:123',
    frame: '02',
    slug: 'Demo table',
    src: dost3Img,
    alt: 'Two exhibitors with a laptop preparing and troubleshooting competition robots lined up on the booth game mat',
    caption: 'Hardware setup and troubleshooting at the demo table',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:122',
    frame: '03',
    slug: 'Credential',
    src: dost2Img,
    alt: 'Exhibitor pass on a blue lanyard held up inside the DOST Bicol RSTW exhibition hall',
    caption: 'Robotics exhibitor pass on the hall floor',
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
    caption: 'Main exhibition hall entrance and DOST pillar displays',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:125',
    frame: '05',
    slug: 'Plenary hall',
    src: dost5Img,
    alt: 'Main auditorium stage and seating prepared for the DOST Bicol RSTW plenary program',
    caption: 'Main auditorium stage for the plenary program',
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
          <div className="dost-dateline" aria-label="Bulletin dateline">
            <span className="dost-dateline__item dost-dateline__item--edition">
              Exhibition bulletin
            </span>
            <span className="dost-dateline__item dost-dateline__item--center">
              DOST Bicol RSTW
            </span>
            <span className="dost-dateline__item dost-dateline__item--date">
              Bicol Region, 2024
            </span>
          </div>

          <div className="dost-banner">
            <div className="dost-banner__main">
              <h1 className="dost-headline">
                DOST Bicol Regional Science, Technology, and Innovation Week
              </h1>
              <p className="dost-deck">
                Live competition robot demonstrations and STEM outreach across
                the Bicol Region
              </p>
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

        <section
          className="dost-front"
          aria-label="Front-page dispatch and lead photograph"
        >
          <div className="dost-front__lead">{renderFrame(0, 'lead')}</div>

          <div className="dost-front__story">
            <div className="dost-story-head">
              <h2 className="dost-story-head__title">Floor dispatch</h2>
              <span className="dost-story-head__role">Robotics Exhibitor</span>
            </div>

            <div className="dost-columns">
              <p className="dost-copy">
                <span className="dost-dropcap">I</span> was invited as a
                Robotics Exhibitor for the DOST Bicol Regional Science,
                Technology, and Innovation Week.
              </p>
              <p className="dost-copy">
                At our booth we ran live demonstrations of our competition
                robots, walking students, teachers, and visitors from across
                the region through how the machines were built, wired, and
                programmed.
              </p>
            </div>

            <aside
              className="dost-record"
              aria-labelledby="dost-record-heading"
            >
              <h3 id="dost-record-heading" className="dost-record__heading">
                Exhibition record
              </h3>
              <dl className="dost-record__list">
                <div className="dost-record__row">
                  <dt className="dost-record__term">Event</dt>
                  <dd className="dost-record__value">DOST Bicol RSTW</dd>
                </div>
                <div className="dost-record__row">
                  <dt className="dost-record__term">Role</dt>
                  <dd className="dost-record__value">Robotics Exhibitor</dd>
                </div>
                <div className="dost-record__row">
                  <dt className="dost-record__term">Focus</dt>
                  <dd className="dost-record__value">
                    Hardware demo, STEM outreach
                  </dd>
                </div>
                <div className="dost-record__row">
                  <dt className="dost-record__term">Location</dt>
                  <dd className="dost-record__value">Bicol Region, 2024</dd>
                </div>
              </dl>
            </aside>

            <nav className="dost-index" aria-label="Photograph index">
              <span className="dost-index__label">In this sheet</span>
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
              <span className="dost-contact__meta">
                Frames 02–05 · Select any frame for full color
              </span>
            </div>

            <div
              className="dost-print-toggle"
              role="group"
              aria-label="Photograph print treatment"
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
