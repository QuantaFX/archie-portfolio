import { useEffect, useState, type CSSProperties } from 'react';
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

  const renderPlate = (idx: number, isLead = false) => {
    const photo = PHOTOS[idx];
    const plateLabel = `Plate ${idx + 1}`;

    return (
      <figure
        key={photo.id}
        className={`sp-plate${isLead ? ' dost-plate--lead' : ''}`}
      >
        <button
          type="button"
          className={`sp-plate__frame sp-plate__frame--${photo.orientation}`}
          data-node-id={photo.id}
          onClick={() => setActiveIndex(idx)}
          aria-label={`Open ${plateLabel}: ${photo.caption}`}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading={isLead ? 'eager' : 'lazy'}
            fetchPriority={isLead ? 'high' : undefined}
            decoding="async"
          />
        </button>
        <figcaption className="sp-caption">
          <span className="sp-caption__num">{plateLabel}</span>
          <span className="sp-caption__text">{photo.caption}</span>
        </figcaption>
      </figure>
    );
  };

  return (
    <div className="subpage dost-page">
      <SubpageNav onBack={onBack} exhibit="dost-bicol" />

      <article className="dost-report">
        <header className="sp-masthead">
          <p className="sp-context">
            <span>Exhibition</span>
            <span className="sp-context__date">Bicol Region, 2024</span>
          </p>

          <div className="sp-masthead__row">
            <h1 className="sp-title">
              DOST Bicol Regional Science, Technology, and Innovation Week
            </h1>
            <img
              className="sp-emblem dost-emblem"
              src={dostLogoImg}
              alt="2024 Bicol RSTW emblem"
              width={764}
              height={532}
            />
          </div>

          <dl
            className="sp-ledger dost-ledger"
            style={{ '--sp-ledger-cols': 3 } as CSSProperties}
            aria-label="Exhibition details"
          >
            <div className="sp-ledger__item">
              <dt className="sp-term">Event</dt>
              <dd className="sp-value">DOST Bicol RSTW</dd>
            </div>
            <div className="sp-ledger__item">
              <dt className="sp-term">Role</dt>
              <dd className="sp-value">Robotics Exhibitor</dd>
            </div>
            <div className="sp-ledger__item">
              <dt className="sp-term">Focus</dt>
              <dd className="sp-value">Hardware demo, STEM outreach</dd>
            </div>
          </dl>

          <p className="sp-lede dost-lede">
            I was invited as a Robotics Exhibitor for the DOST Bicol Regional
            Science, Technology, and Innovation Week. At our booth we ran live
            demonstrations of our competition robots, walking students,
            teachers, and visitors from across the region through how the
            machines were built, wired, and programmed.
          </p>
        </header>

        <section className="dost-lead" aria-label="Lead exhibition photograph">
          {renderPlate(0, true)}
        </section>

        <section className="sp-section" aria-labelledby="dost-sheet-heading">
          <div className="sp-section-head">
            <h2 id="dost-sheet-heading" className="sp-section-title">
              Contact sheet
            </h2>
            <span className="sp-section-meta">Plates 2–5</span>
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
