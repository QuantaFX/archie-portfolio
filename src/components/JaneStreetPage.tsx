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

const PROGRAM_FACTS = [
  { term: 'Program', value: 'SEE Program' },
  { term: 'Track', value: 'SWE Track' },
  { term: 'Selection', value: '1 of 20 across APAC' },
  { term: 'Location', value: 'Hong Kong SAR, 2026' },
] as const;

const FIGURES = [
  {
    id: '4:78',
    num: '01',
    src: janeStreet3Img,
    alt: 'Victoria Harbour waterfront panorama looking toward Hong Kong Island under a clear blue sky',
    caption: 'Afternoon view across Victoria Harbour',
    note: 'Hong Kong Island waterfront',
  },
  {
    id: '4:29',
    num: '02',
    src: janeStreet1Img,
    alt: 'Elevated walkways and high-rise towers in Central, Hong Kong seen from above',
    caption: 'Central, Hong Kong walkways and skyline',
    note: 'Elevated walkways seen from above',
  },
  {
    id: '4:79',
    num: '03',
    src: janeStreet4Img,
    alt: 'Curved glass skyscraper facade in Hong Kong photographed at dusk',
    caption: 'Curved glass tower in Hong Kong',
    note: 'Photographed at dusk',
  },
  {
    id: '4:30',
    num: '04',
    src: janeStreet2Img,
    alt: 'Jane Street SEE blue shirt, tote bag, red spiral notebook, playing cards, and insulated water bottle',
    caption: 'SEE shirt, tote, notebook, playing cards, and water bottle',
    note: 'Jane Street SEE program kit',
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
            <p className="js-dateline__rubric">Program Dispatch · SWE Track</p>
          </div>

          <figure className="js-bleed">
            <button
              type="button"
              className="js-photo js-photo--bleed"
              data-node-id={heroFig.id}
              aria-label={`Inspect figure ${heroFig.num}: ${heroFig.caption}`}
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
              <span className="js-fig-hint" aria-hidden="true">
                Click any photograph to inspect
              </span>
            </figcaption>
          </figure>

          <div className="js-titleblock">
            <h1 className="js-headline">Jane Street SEE Program</h1>
            <p className="js-deck">
              One of 20 students selected across the APAC region for Jane
              Street’s exploratory program in Hong Kong
            </p>
          </div>
        </header>

        {/* Feature body + magazine fact panel sidebar */}
        <section
          className="js-editorial"
          aria-label="Program notes and areas of study"
        >
          <div className="js-body">
            <p className="js-prose js-prose--dropcap">
              Attending Jane Street’s SEE Program in Hong Kong on the SWE track,
              I studied functional programming in OCaml alongside engineering
              workflows across quantitative trading, AI/ML, and internal tools.
            </p>
            <p className="js-prose">
              These four photographs record Hong Kong alongside the program —
              Victoria Harbour in afternoon light, Central’s walkways and
              skyline, a curved glass tower at dusk, and the SEE program kit.
            </p>
            <div className="js-body__folio" aria-hidden="true">
              <span className="js-body__rule" />
              <span className="js-body__note">Figures 01–04 · Hong Kong SAR</span>
            </div>
          </div>

          <aside className="js-factbox" aria-labelledby="js-factbox-heading">
            <div className="js-factbox__head">
              <h2 id="js-factbox-heading" className="js-factbox__title">
                Program notes
              </h2>
              <img
                className="js-factbox__mark"
                src={janeStreetLogoSvg}
                alt="Jane Street"
              />
            </div>

            <dl className="js-facts">
              {PROGRAM_FACTS.map(({ term, value }) => (
                <div className="js-facts__row" key={term}>
                  <dt className="js-facts__term">{term}</dt>
                  <dd className="js-facts__val">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="js-study">
              <h3 className="js-study__heading">Areas of study</h3>
              <ol className="js-study__list">
                {FOCUS_AREAS.map((area, idx) => (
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
        <section
          className="js-spread-section"
          aria-labelledby="js-spread-city-heading"
        >
          <div className="js-spread-folio">
            <h2 id="js-spread-city-heading" className="js-spread-folio__title">
              Photographs
            </h2>
            <span className="js-spread-folio__meta">Figures 02–04</span>
          </div>

          <div className="js-diptych">
            <figure className="js-entry js-entry--lead">
              <figcaption className="js-margin-caption js-margin-caption--left">
                <span className="js-fig-num">{centralFig.num}</span>
                <p className="js-fig-title">{centralFig.caption}</p>
                <p className="js-fig-sub">{centralFig.note}</p>
              </figcaption>
              <button
                type="button"
                className="js-photo js-photo--portrait"
                data-node-id={centralFig.id}
                aria-label={`Inspect figure ${centralFig.num}: ${centralFig.caption}`}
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
                aria-label={`Inspect figure ${towerFig.num}: ${towerFig.caption}`}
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
                <p className="js-fig-sub">{towerFig.note}</p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Spread II: Closing still-life spread */}
        <section
          className="js-closing"
          aria-label="Jane Street SEE program kit photograph"
        >
          <figure className="js-closing__spread">
            <figcaption className="js-closing__margin">
              <span className="js-fig-num">{kitFig.num}</span>
              <p className="js-fig-title">{kitFig.caption}</p>
              <p className="js-fig-sub">{kitFig.note}</p>
            </figcaption>
            <button
              type="button"
              className="js-photo js-photo--landscape"
              data-node-id={kitFig.id}
              aria-label={`Inspect figure ${kitFig.num}: ${kitFig.caption}`}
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
