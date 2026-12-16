import '../styles/pages/jane-street.css';
import { useEffect, useState } from 'react';
import { Lightbox } from './Lightbox';
import janeStreetLogoSvg from '../assets/jane-street-logo.svg';
import janeStreet1Img from '../assets/jane-street-1.png';
import janeStreet2Img from '../assets/jane-street-2.png';
import janeStreet3Img from '../assets/jane-street-3.png';
import janeStreet4Img from '../assets/jane-street-4.png';

interface JaneStreetPageProps {
  onBack: () => void;
}

const FOCUS_AREAS = [
  'OCaml',
  'Quantitative Trading',
  'AI/ML',
  'Internal Tools',
] as const;

const PLATES = [
  {
    id: '4:78',
    plate: 'Plate 1',
    src: janeStreet3Img,
    alt: 'Victoria Harbour waterfront panorama looking toward Hong Kong Island under a clear blue sky',
    caption: 'Afternoon view across Victoria Harbour',
    orientation: 'landscape' as const,
  },
  {
    id: '4:29',
    plate: 'Plate 2',
    src: janeStreet1Img,
    alt: 'Elevated walkways and high-rise towers in Central, Hong Kong seen from above',
    caption: 'Elevated walkways and skyline in Central',
    orientation: 'portrait' as const,
  },
  {
    id: '4:79',
    plate: 'Plate 3',
    src: janeStreet4Img,
    alt: 'Curved glass skyscraper facade in Hong Kong photographed at dusk',
    caption: 'Curved glass tower in Hong Kong',
    orientation: 'portrait' as const,
  },
  {
    id: '4:30',
    plate: 'Plate 4',
    src: janeStreet2Img,
    alt: 'Jane Street SEE blue shirt, tote bag, red spiral notebook, playing cards, and insulated water bottle',
    caption: 'SEE shirt, tote, notebook, and water bottle',
    orientation: 'landscape' as const,
  },
];

const LIGHTBOX_ITEMS = PLATES.map(({ src, alt, caption }) => ({
  src,
  alt,
  caption,
}));

export function JaneStreetPage({ onBack }: JaneStreetPageProps) {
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

  return (
    <div className="subpage jane-street">
      <nav className="subpage__nav">
        <button type="button" className="subpage__back" onClick={onBack}>
          ← Back to Journal
        </button>
      </nav>

      <article className="jane-street__spread">
        <header className="jane-street__header">
          <div className="jane-street__colophon">
            <img
              className="jane-street__imprint"
              src={janeStreetLogoSvg}
              alt="Jane Street"
            />
            <p className="jane-street__dateline">Hong Kong SAR, 2026</p>
          </div>

          <h1 className="jane-street__title">Jane Street SEE Program</h1>
          <p className="jane-street__subtitle">
            SWE Track — 1 of 20 students across APAC
          </p>
        </header>

        <section
          className="jane-street__dossier"
          aria-label="Program notes and areas of study"
        >
          <p className="jane-street__essay">
            I spent a week in Hong Kong as one of 20 students selected across
            APAC for Jane Street’s SEE Program on the SWE track. Most days were
            spent studying functional programming in OCaml and seeing how
            engineering workflows fit together across quantitative trading,
            AI/ML, and internal tools. Between sessions, I walked the elevated
            walkways around Central and took a few photographs across Victoria
            Harbour.
          </p>

          <div className="jane-street__index">
            <h2 className="jane-street__index-label">Areas of study</h2>
            <ol className="jane-street__topics">
              {FOCUS_AREAS.map((area, index) => (
                <li className="jane-street__topic" key={area}>
                  <span className="jane-street__topic-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="jane-street__topic-name">{area}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="jane-street__plates"
          aria-label="Photographs from Hong Kong"
        >
          <div className="jane-street__plates-head">
            <h2 className="jane-street__plates-title">Photographs</h2>
            <span className="jane-street__plates-count">4 plates</span>
          </div>

          <div className="jane-street__row jane-street__row--opening">
            {[PLATES[0], PLATES[1]].map((plate, offset) => {
              const plateIndex = offset;
              return (
                <figure className="jane-street__plate" key={plate.id}>
                  <button
                    type="button"
                    className="jane-street__plate-trigger"
                    data-node-id={plate.id}
                    aria-label={`View ${plate.plate}: ${plate.caption}`}
                    onClick={() => setActiveIndex(plateIndex)}
                  >
                    <span
                      className={`jane-street__frame jane-street__frame--${plate.orientation}`}
                    >
                      <img
                        src={plate.src}
                        alt={plate.alt}
                        loading="eager"
                        decoding="async"
                      />
                    </span>
                  </button>
                  <figcaption className="jane-street__caption">
                    <span className="jane-street__plate-num">{plate.plate}</span>
                    <span className="jane-street__plate-text">
                      {plate.caption}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="jane-street__row jane-street__row--closing">
            {[PLATES[2], PLATES[3]].map((plate, offset) => {
              const plateIndex = offset + 2;
              const isStepped = offset === 1;
              return (
                <figure
                  className={
                    isStepped
                      ? 'jane-street__plate jane-street__plate--stepped'
                      : 'jane-street__plate'
                  }
                  key={plate.id}
                >
                  <button
                    type="button"
                    className="jane-street__plate-trigger"
                    data-node-id={plate.id}
                    aria-label={`View ${plate.plate}: ${plate.caption}`}
                    onClick={() => setActiveIndex(plateIndex)}
                  >
                    <span
                      className={`jane-street__frame jane-street__frame--${plate.orientation}`}
                    >
                      <img
                        src={plate.src}
                        alt={plate.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  </button>
                  <figcaption className="jane-street__caption">
                    <span className="jane-street__plate-num">{plate.plate}</span>
                    <span className="jane-street__plate-text">
                      {plate.caption}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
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
