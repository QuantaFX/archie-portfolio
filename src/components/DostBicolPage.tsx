import { useEffect, useState } from 'react';
import '../styles/pages/dost-bicol.css';
import { Lightbox } from './Lightbox';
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
    src: dost3Img,
    alt: 'Two exhibitors with a laptop preparing and troubleshooting competition robots lined up on the booth game mat',
    caption: 'Hardware setup and troubleshooting at the demo table',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:122',
    src: dost2Img,
    alt: 'Exhibitor pass on a blue lanyard held up inside the DOST Bicol RSTW exhibition hall',
    caption: 'Robotics exhibitor pass on the hall floor',
    orientation: 'portrait',
    width: 1536,
    height: 2048,
  },
  {
    id: '16:121',
    src: dost1Img,
    alt: 'DOST Bicol RSTW exhibition hall entrance with illuminated pillar displays for Sustainability, Wealth Protection, Wealth Creation, and Well-being',
    caption: 'Main exhibition hall entrance and DOST pillar displays',
    orientation: 'landscape',
    width: 2048,
    height: 1536,
  },
  {
    id: '16:125',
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

  const leadPhoto = PHOTOS[0];

  const renderPlate = (idx: number) => {
    const photo = PHOTOS[idx];
    const plateNumber = String(idx + 1).padStart(2, '0');

    return (
      <figure key={photo.id} className="dost-plate">
        <button
          type="button"
          className={`dost-plate__frame dost-plate__frame--${photo.orientation}`}
          data-node-id={photo.id}
          onClick={() => setActiveIndex(idx)}
          aria-label={`Open Plate ${plateNumber}: ${photo.caption}`}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
          />
        </button>
        <figcaption className="dost-plate__caption">
          <span className="dost-plate__num">Plate {plateNumber}</span>
          <span className="dost-plate__text">{photo.caption}</span>
        </figcaption>
      </figure>
    );
  };

  return (
    <div className="subpage dost-page">
      <nav className="subpage__nav">
        <button type="button" className="subpage__back" onClick={onBack}>
          ← Back to Journal
        </button>
      </nav>

      <article className="dost-report">
        <header className="dost-masthead">
          <div className="dost-masthead__top">
            <div className="dost-masthead__heading">
              <p className="dost-eyebrow">Exhibit booth report</p>
              <h1 className="dost-title">
                DOST Bicol Regional Science, Technology, and Innovation Week
              </h1>
            </div>
            <div className="dost-emblem">
              <img
                src={dostLogoImg}
                alt="2024 Bicol RSTW emblem"
                width={764}
                height={532}
              />
            </div>
          </div>

          <dl className="dost-specs" aria-label="Exhibition details">
            <div className="dost-specs__item">
              <dt>Event</dt>
              <dd>DOST Bicol RSTW</dd>
            </div>
            <div className="dost-specs__item">
              <dt>Role</dt>
              <dd>Robotics Exhibitor</dd>
            </div>
            <div className="dost-specs__item">
              <dt>Focus</dt>
              <dd>Hardware demo, STEM outreach</dd>
            </div>
            <div className="dost-specs__item">
              <dt>Place and year</dt>
              <dd>Bicol Region, 2024</dd>
            </div>
          </dl>

          <p className="dost-statement">
            I was invited as a Robotics Exhibitor for the DOST Bicol Regional
            Science, Technology, and Innovation Week. At our booth we ran live
            demonstrations of our competition robots, walking students,
            teachers, and visitors from across the region through how the
            machines were built, wired, and programmed.
          </p>
        </header>

        <section className="dost-lead" aria-label="Lead exhibition photograph">
          <figure className="dost-plate dost-plate--lead">
            <button
              type="button"
              className="dost-plate__frame dost-plate__frame--landscape"
              data-node-id={leadPhoto.id}
              onClick={() => setActiveIndex(0)}
              aria-label={`Open Plate 01: ${leadPhoto.caption}`}
            >
              <img
                src={leadPhoto.src}
                alt={leadPhoto.alt}
                width={leadPhoto.width}
                height={leadPhoto.height}
                loading="eager"
                fetchPriority="high"
              />
            </button>
            <figcaption className="dost-plate__caption dost-plate__caption--lead">
              <span className="dost-plate__num">Plate 01</span>
              <span className="dost-plate__text">{leadPhoto.caption}</span>
              <span className="dost-plate__index" aria-hidden="true">
                01 / 05
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="dost-sheet" aria-label="Exhibition contact sheet">
          <div className="dost-sheet__bar">
            <h2 className="dost-sheet__heading">Contact sheet</h2>
            <span className="dost-sheet__count">Plates 02–05</span>
          </div>

          <div className="dost-sheet__row dost-sheet__row--paired">
            {renderPlate(1)}
            {renderPlate(2)}
          </div>

          <div className="dost-sheet__row dost-sheet__row--even">
            {renderPlate(3)}
            {renderPlate(4)}
          </div>
        </section>
      </article>

      <Lightbox
        items={LIGHTBOX_ITEMS}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </div>
  );
}
