import '../styles/pages/jane-street.css';
import { useEffect, useState } from 'react';
import { Lightbox } from './Lightbox';
import { SubpageNav } from './SubpageNav';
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

  const renderPlate = (plateIndex: number, stepped = false) => {
    const plate = PLATES[plateIndex];
    // Plates 1 and 2 sit in the first screenful; 3 and 4 wait for scroll.
    const isAboveFold = plateIndex < 2;
    return (
      <figure
        className={`sp-plate${stepped ? ' jane-street__plate--stepped' : ''}`}
        key={plate.id}
      >
        <button
          type="button"
          className={`sp-plate__frame sp-plate__frame--${plate.orientation}`}
          data-node-id={plate.id}
          aria-label={`View ${plate.plate}: ${plate.caption}`}
          onClick={() => setActiveIndex(plateIndex)}
        >
          <img
            src={plate.src}
            alt={plate.alt}
            loading={isAboveFold ? 'eager' : 'lazy'}
            decoding="async"
          />
        </button>
        <figcaption className="sp-caption">
          <span className="sp-caption__num">{plate.plate}</span>
          <span className="sp-caption__text">{plate.caption}</span>
        </figcaption>
      </figure>
    );
  };

  return (
    <div className="subpage jane-street">
      <SubpageNav onBack={onBack} exhibit="jane-street" />

      <article className="jane-street__spread">
        <header className="sp-masthead">
          <p className="sp-context">
            <span>Program</span>
            <span className="sp-context__date">Hong Kong SAR, 2026</span>
          </p>

          <div className="sp-masthead__row">
            <div>
              <h1 className="sp-title">Jane Street SEE Program</h1>
              <p className="sp-standfirst">
                SWE Track, one of 20 students selected across APAC
              </p>
            </div>
            <img
              className="sp-emblem jane-street__imprint"
              src={janeStreetLogoSvg}
              alt="Jane Street"
            />
          </div>
        </header>

        <section
          className="jane-street__dossier"
          aria-label="Program notes and areas of study"
        >
          <p className="sp-lede">
            I spent a week in Hong Kong as one of 20 students selected across
            APAC for Jane Street’s SEE Program on the SWE track. Most days were
            spent studying functional programming in OCaml and seeing how
            engineering workflows fit together across quantitative trading,
            AI/ML, and internal tools. Between sessions, I walked the elevated
            walkways around Central and took a few photographs across Victoria
            Harbour.
          </p>

          <div className="jane-street__index">
            <h2 className="sp-term jane-street__index-label">Areas of study</h2>
            <ol className="jane-street__topics">
              {FOCUS_AREAS.map((area, index) => (
                <li className="jane-street__topic" key={area}>
                  <span className="sp-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="sp-value">{area}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="sp-section"
          aria-labelledby="jane-street-plates-heading"
        >
          <div className="sp-section-head">
            <h2 id="jane-street-plates-heading" className="sp-section-title">
              Photographs
            </h2>
            <span className="sp-section-meta">Plates 1–4</span>
          </div>

          <div className="jane-street__row jane-street__row--opening">
            {renderPlate(0)}
            {renderPlate(1)}
          </div>

          <div className="jane-street__row jane-street__row--closing">
            {renderPlate(2)}
            {renderPlate(3, true)}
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
