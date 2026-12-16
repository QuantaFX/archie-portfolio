import { useEffect, useState } from 'react';
import '../styles/pages/science-without-borders.css';
import { Lightbox } from './Lightbox';
import { SubpageNav } from './SubpageNav';
import swbLogoImg from '../assets/swb-logo.png';
import swbArtworkImg from '../assets/swb-artwork.png';
import swbWipImg from '../assets/swb-wip.png';

interface ScienceWithoutBordersPageProps {
  onBack: () => void;
}

const FINALIST_URL =
  'https://www.livingoceansfoundation.org/announcing-the-winners-of-the-peoples-choice-award-in-the-2023-science-without-borders-challenge';

const PLATES = [
  {
    id: '16:126',
    src: swbArtworkImg,
    alt: 'Colored pencil artwork "Experiencing Perspectives": a close-up of a slender-snouted crocodile eye with a tear at its lid, with smokestacks and a hunter reflected in the iris, for the 2023 Science Without Borders Challenge',
    caption:
      'Experiencing Perspectives, 2023. Colored pencil. Top 15 Finalist out of 1,200+ international entries',
  },
  {
    id: '16:138',
    src: swbWipImg,
    alt: 'Studio desk view showing colored pencils and "Experiencing Perspectives" in progress',
    caption:
      'Studio desk while layering colored pencil details for Experiencing Perspectives',
  },
];

const WALL_LABEL_SPECS = [
  { term: 'Year', value: '2023' },
  { term: 'Medium', value: 'Colored pencil' },
  { term: 'Theme', value: 'Ocean conservation' },
  { term: 'Competition', value: 'Science Without Borders® Challenge' },
  { term: 'Organizer', value: 'Khaled bin Sultan Living Oceans Foundation' },
  {
    term: 'Recognition',
    value: 'Top 15 Finalist out of 1,200+ international entries',
  },
];

export function ScienceWithoutBordersPage({
  onBack,
}: ScienceWithoutBordersPageProps) {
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
    <div className="subpage swb-page">
      <SubpageNav onBack={onBack} exhibit="science-without-borders" />

      <main className="swb-catalogue">
        <p className="sp-context">
          <span>Artwork</span>
          <span className="sp-context__date">
            Science Without Borders® Challenge, 2023
          </span>
        </p>

        <article className="swb-exhibition">
          <figure className="sp-plate swb-plate--hero">
            <button
              type="button"
              className="sp-plate__frame swb-plate__frame--hero"
              data-node-id={PLATES[0].id}
              onClick={() => setActiveIndex(0)}
              aria-label="Open Plate 1: Experiencing Perspectives in full view"
            >
              <img
                src={PLATES[0].src}
                alt={PLATES[0].alt}
                width={1500}
                height={1106}
                loading="eager"
                fetchPriority="high"
              />
            </button>
            <figcaption className="sp-caption">
              <span className="sp-caption__num">Plate 1</span>
              <span className="sp-caption__text">
                Experiencing Perspectives, 2023, colored pencil
              </span>
            </figcaption>
          </figure>

          <aside className="swb-label" aria-label="Artwork wall label">
            <p className="sp-term">Archie Junio</p>
            <h1 className="sp-title swb-label__title">
              Experiencing Perspectives
            </h1>

            <dl className="sp-specs swb-specs">
              {WALL_LABEL_SPECS.map((spec) => (
                <div key={spec.term} className="sp-specs__row">
                  <dt className="sp-term">{spec.term}</dt>
                  <dd className="sp-value">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <a
              className="sp-link swb-label__link"
              href={FINALIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-node-id="16:140"
            >
              <span>Official finalist feature</span>
              <span className="sp-link__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </aside>
        </article>

        <section className="swb-band" aria-labelledby="swb-note-heading">
          <h2 id="swb-note-heading" className="sp-section-title">
            Note on the piece
          </h2>
          <div className="swb-band__body">
            <p className="sp-lede">
              For the 2023 Science Without Borders® Challenge, I wanted to shift
              the point of view from looking at an animal to being looked back
              at. <cite>Experiencing Perspectives</cite> fills the frame with a
              single slender-snouted crocodile’s eye, a tear at its lid, using
              the iris to mirror the human presence pressing on its habitat.
            </p>
            <p className="sp-lede">
              Every scale, reflection, and highlight was built slowly in layered
              colored pencil. The drawing was selected as a Top 15 Finalist out
              of 1,200+ international submissions in the Khaled bin Sultan
              Living Oceans Foundation’s annual ocean conservation art
              competition.
            </p>
          </div>
        </section>

        <section className="swb-band" aria-labelledby="swb-process-heading">
          <h2 id="swb-process-heading" className="sp-section-title">
            In progress
          </h2>
          <div className="swb-band__body swb-process">
            <figure className="sp-plate">
              <button
                type="button"
                className="sp-plate__frame sp-plate__frame--landscape"
                data-node-id={PLATES[1].id}
                onClick={() => setActiveIndex(1)}
                aria-label="Open Plate 2: Studio work in progress in full view"
              >
                <img
                  src={PLATES[1].src}
                  alt={PLATES[1].alt}
                  width={4096}
                  height={3072}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption className="sp-caption">
                <span className="sp-caption__num">Plate 2</span>
                <span className="sp-caption__text">
                  Studio desk while layering colored pencil details
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="swb-band" aria-labelledby="swb-exhibition-heading">
          <h2 id="swb-exhibition-heading" className="sp-section-title">
            Exhibition credit
          </h2>
          <div className="swb-band__body swb-colophon">
            <img
              className="swb-colophon__mark"
              src={swbLogoImg}
              alt="Khaled bin Sultan Living Oceans Foundation"
              width={400}
              height={369}
              loading="lazy"
              decoding="async"
            />
            <div>
              <p className="sp-value">
                Khaled bin Sultan Living Oceans Foundation
              </p>
              <p className="sp-term">Science Without Borders® Challenge, 2023</p>
            </div>
          </div>
        </section>
      </main>

      <Lightbox
        items={PLATES}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </div>
  );
}
