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

const ALSO_COVERED = [
  'Quantitative trading',
  'AI/ML',
  'Internal tools',
] as const;

const FIGURES = [
  {
    id: '4:78',
    num: '01',
    src: janeStreet3Img,
    alt: 'Victoria Harbour and the Hong Kong Island skyline on a clear day',
    caption: 'Afternoon view across Victoria Harbour',
  },
  {
    id: '4:29',
    num: '02',
    src: janeStreet1Img,
    alt: 'Elevated walkways and towers in Central, Hong Kong, seen from above',
    caption: 'Walkways in Central',
  },
  {
    id: '4:79',
    num: '03',
    src: janeStreet4Img,
    alt: 'Curved glass skyscraper in Hong Kong against a blue sky',
    caption: 'Curved glass tower',
  },
  {
    id: '4:30',
    num: '04',
    src: janeStreet2Img,
    alt: 'Jane Street SEE kit: blue shirt, tote bag, red spiral notebook, playing cards and a water bottle',
    caption: 'The SEE kit',
  },
] as const;

const LIGHTBOX_ITEMS = FIGURES.map(({ src, alt, caption }) => ({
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

  const heroFig = FIGURES[0];
  const centralFig = FIGURES[1];
  const towerFig = FIGURES[2];
  const kitFig = FIGURES[3];

  return (
    <div className="subpage jane-street">
      <SubpageNav onBack={onBack} exhibit="jane-street" />

      <article className="js-feature">
        {/* Opening editorial header + full-bleed Victoria Harbour photograph */}
        <header className="js-opener">
          <div className="js-opener__bar">
            <p className="js-dateline">
              <span className="js-dateline__place">Hong Kong SAR</span>
              <span className="js-dateline__sep" aria-hidden="true">
                /
              </span>
              <span className="js-dateline__year">2026</span>
            </p>
          </div>

          <figure className="js-bleed">
            <button
              type="button"
              className="js-photo js-photo--bleed"
              data-node-id={heroFig.id}
              aria-label={`Open photo ${heroFig.num}: ${heroFig.caption}`}
              onClick={() => setActiveIndex(0)}
            >
              <img
                src={heroFig.src}
                alt={heroFig.alt}
                loading="eager"
                decoding="sync"
              />
            </button>
            <figcaption className="js-bleed__caption">
              <span className="js-fig-num">{heroFig.num}</span>
              <span className="js-fig-text">{heroFig.caption}</span>
            </figcaption>
          </figure>

          <div className="js-titleblock">
            <h1 className="js-headline">Jane Street SEE Program</h1>
            <p className="js-deck">
              One of 20 students picked from across APAC.
            </p>
          </div>
        </header>

        {/* Feature body + magazine fact panel sidebar */}
        <section className="js-editorial">
          <div className="js-body">
            <p className="js-prose js-prose--dropcap">
              I was on the SWE track. We learned functional programming in
              OCaml.
            </p>
          </div>

          <aside className="js-factbox" aria-label="Jane Street">
            <div className="js-factbox__head">
              <img
                className="js-factbox__mark"
                src={janeStreetLogoSvg}
                alt="Jane Street"
              />
            </div>

            <div className="js-study">
              <h3 className="js-study__heading">Also covered</h3>
              <ol className="js-study__list">
                {ALSO_COVERED.map((area, idx) => (
                  <li className="js-study__item" key={area}>
                    <span className="js-study__num" aria-hidden="true">
                      0{idx + 1}
                    </span>
                    <span className="js-study__name">{area}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </section>

        {/* Spread I: Asymmetric architectural diptych with marginal captions */}
        <section className="js-spread-section" aria-label="Photos">
          <div className="js-diptych">
            <figure className="js-entry js-entry--lead">
              <figcaption className="js-margin-caption js-margin-caption--left">
                <span className="js-fig-num">{centralFig.num}</span>
                <p className="js-fig-title">{centralFig.caption}</p>
              </figcaption>
              <button
                type="button"
                className="js-photo js-photo--portrait"
                data-node-id={centralFig.id}
                aria-label={`Open photo ${centralFig.num}: ${centralFig.caption}`}
                onClick={() => setActiveIndex(1)}
              >
                <img
                  src={centralFig.src}
                  alt={centralFig.alt}
                  loading="eager"
                  decoding="sync"
                />
              </button>
            </figure>

            <figure className="js-entry js-entry--offset">
              <button
                type="button"
                className="js-photo js-photo--portrait"
                data-node-id={towerFig.id}
                aria-label={`Open photo ${towerFig.num}: ${towerFig.caption}`}
                onClick={() => setActiveIndex(2)}
              >
                <img
                  src={towerFig.src}
                  alt={towerFig.alt}
                  loading="eager"
                  decoding="sync"
                />
              </button>
              <figcaption className="js-margin-caption js-margin-caption--below">
                <span className="js-fig-num">{towerFig.num}</span>
                <p className="js-fig-title">{towerFig.caption}</p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Spread II: Closing still-life spread */}
        <section
          className="js-closing"
          aria-label="SEE kit"
        >
          <figure className="js-closing__spread">
            <figcaption className="js-closing__margin">
              <span className="js-fig-num">{kitFig.num}</span>
              <p className="js-fig-title">{kitFig.caption}</p>
            </figcaption>
            <button
              type="button"
              className="js-photo js-photo--landscape"
              data-node-id={kitFig.id}
              aria-label={`Open photo ${kitFig.num}: ${kitFig.caption}`}
              onClick={() => setActiveIndex(3)}
            >
              <img
                src={kitFig.src}
                alt={kitFig.alt}
                loading="eager"
                decoding="sync"
              />
            </button>
          </figure>
        </section>
      </article>

      <Lightbox
        items={LIGHTBOX_ITEMS}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
        label="Figure"
      />
    </div>
  );
}
