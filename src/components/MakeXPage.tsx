import { useEffect, useState } from 'react';
import '../styles/pages/makex.css';
import makexLogoImg from '../assets/makex-logo.png';
import makex1Img from '../assets/makex-1.png';
import makex2Img from '../assets/makex-2.png';
import makex3Img from '../assets/makex-3.png';
import makex4Img from '../assets/makex-4.png';
import makex5Img from '../assets/makex-5.png';
import { InteractiveNotebook } from './InteractiveNotebook';
import { Lightbox } from './Lightbox';
import { SubpageNav } from './SubpageNav';

interface MakeXPageProps {
  onBack: () => void;
}

const SPECS = [
  { key: 'Challenge', value: 'MakeX Challenge: Energy Innovator' },
  { key: 'Team', value: 'Team D’Artagnan (4 members, PSHS-BRC)' },
  { key: 'Team ID', value: 'X23500001' },
  { key: 'Season', value: '2023' },
  { key: 'Placement', value: 'Philippine National Champion' },
  { key: 'Finals', value: 'World Finals, China' },
  { key: 'Firmware', value: 'C++, Embedded C' },
  { key: 'Control', value: 'Closed-loop PID, sensor fusion, autonomous navigation' },
  { key: 'Build log', value: '24-page engineering notebook' },
];

const PHOTOS = [
  {
    id: '14:104',
    src: makex1Img,
    alt: 'D’Artagnan competition robot chassis and vertical lift mechanism',
    caption: 'D’Artagnan robot chassis and vertical lift stack',
    className: 'makex-plate--portrait',
  },
  {
    id: '14:105',
    src: makex2Img,
    alt: 'MakeX World Robotics Competition 2022–2023 Champion trophy',
    caption: 'MakeX Energy Innovator national championship trophy',
    className: 'makex-plate--portrait',
  },
  {
    id: '16:108',
    src: makex4Img,
    alt: 'Autonomous competition robot undergoing bench testing and calibration',
    caption: 'Pit tuning and autonomous run checks on the bench',
    className: 'makex-plate--landscape',
  },
  {
    id: '15:107',
    src: makex3Img,
    alt: 'Philippine MakeX robotics team in varsity jackets during competition travel',
    caption: 'PSHS-BRC delegation at MakeX',
    className: 'makex-plate--landscape makex-plate--crop-upper',
  },
  {
    id: '16:111',
    src: makex5Img,
    alt: 'Makeblock Philippines Team delegates holding banner at the 2023 World Finals in Yantai, China',
    caption: 'Representing the Philippines at the World Finals in China',
    className: 'makex-plate--full makex-plate--crop-lower',
  },
];

export function MakeXPage({ onBack }: MakeXPageProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    document.body.classList.remove('is-horizontal', 'is-vertical');
    document.body.classList.add('is-subpage');
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || activeIndex !== null) return;
      if (e.key === 'Escape') {
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onBack]);

  return (
    <div className="subpage makex-page">
      <SubpageNav onBack={onBack} exhibit="makex" />

      <main className="makex-dossier">
        <header className="sp-masthead">
          <p className="sp-context">
            <span>Competition</span>
            <span className="sp-context__date">China, 2023</span>
          </p>

          <div className="sp-masthead__row">
            <div>
              <h1 className="sp-title">MakeX World Robotics Competition</h1>
              <p className="sp-standfirst">
                Philippine National Champion, then the World Finals in China
              </p>
            </div>
            <img
              className="sp-emblem makex-emblem"
              src={makexLogoImg}
              alt="MakeX Challenge Energy Innovator emblem"
            />
          </div>

          <div className="makex-brief">
            <p className="sp-lede">
              I captained our four-person robotics team, Team D’Artagnan
              (X23500001), to win the Philippine National Championship and
              represent the Philippines at the World Finals in China. I wrote
              the C++ and Embedded C control firmware for closed-loop PID
              navigation, sensor fusion, and autonomous match routines.
            </p>

            <dl className="sp-specs" aria-label="Technical specifications">
              {SPECS.map((spec) => (
                <div className="sp-specs__row" key={spec.key}>
                  <dt className="sp-term">{spec.key}</dt>
                  <dd className="sp-value">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <section
          className="sp-section"
          aria-labelledby="makex-notebook-heading"
        >
          <div className="sp-section-head">
            <h2 id="makex-notebook-heading" className="sp-section-title">
              Engineering notebook
            </h2>
            <p className="sp-section-meta">24 pages, Team D’Artagnan</p>
          </div>

          <InteractiveNotebook />
        </section>

        <section className="sp-section" aria-labelledby="makex-figures-heading">
          <div className="sp-section-head">
            <h2 id="makex-figures-heading" className="sp-section-title">
              Field photographs
            </h2>
            <p className="sp-section-meta">Plates 1–5</p>
          </div>

          <div className="makex-plate-grid">
            {PHOTOS.map((photo, idx) => {
              const plateLabel = `Plate ${idx + 1}`;
              return (
                <figure
                  key={photo.id}
                  className={`sp-plate makex-plate ${photo.className}`}
                  data-node-id={photo.id}
                >
                  <button
                    type="button"
                    className="sp-plate__frame"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Open ${plateLabel}: ${photo.caption}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  <figcaption className="sp-caption">
                    <span className="sp-caption__num">{plateLabel}</span>
                    <span className="sp-caption__text">{photo.caption}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      </main>

      <Lightbox
        items={PHOTOS}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </div>
  );
}
