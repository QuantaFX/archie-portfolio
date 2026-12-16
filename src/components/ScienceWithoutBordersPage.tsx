import { useEffect, useState } from 'react';
import '../styles/pages/science-without-borders.css';
import { Lightbox } from './Lightbox';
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
    alt: 'Colored pencil artwork "Experiencing Perspectives" showing a close-up sea turtle eye with industrial smokestacks and a figure reflected in the iris, for the 2023 Science Without Borders Challenge',
    caption:
      'Experiencing Perspectives (2023) — colored pencil, Top 15 Finalist out of 1,200+ international entries',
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
      <nav className="subpage__nav">
        <button type="button" className="subpage__back" onClick={onBack}>
          ← Back to Journal
        </button>
      </nav>

      <main className="swb-catalogue">
        <article className="swb-exhibition">
          <figure className="swb-plate">
            <button
              type="button"
              className="swb-plate__trigger swb-plate__trigger--hero"
              data-node-id={PLATES[0].id}
              onClick={() => setActiveIndex(0)}
              aria-label="Inspect Plate I: Experiencing Perspectives in full view"
            >
              <img
                className="swb-plate__img"
                src={PLATES[0].src}
                alt={PLATES[0].alt}
                width={1500}
                height={1106}
                decoding="async"
                fetchPriority="high"
              />
            </button>
            <figcaption className="swb-plate__caption">
              <span className="swb-plate__caption-main">
                <span className="swb-plate__num">Plate I</span>
                <span>
                  <span className="swb-plate__title-inline">
                    Experiencing Perspectives
                  </span>
                  , 2023
                </span>
              </span>
              <span className="swb-plate__inspect">Open full plate</span>
            </figcaption>
          </figure>

          <aside className="swb-label" aria-label="Artwork wall label">
            <p className="swb-label__artist">Archie Junio</p>
            <h1 className="swb-label__title">
              <cite>Experiencing Perspectives</cite>
            </h1>

            <dl className="swb-specs">
              {WALL_LABEL_SPECS.map((spec) => (
                <div key={spec.term} className="swb-specs__row">
                  <dt className="swb-specs__term">{spec.term}</dt>
                  <dd className="swb-specs__value">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="swb-label__action">
              <a
                className="swb-ext-link"
                href={FINALIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-node-id="16:140"
              >
                <span>Official finalist feature</span>
                <svg
                  className="swb-ext-link__icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </aside>
        </article>

        <section className="swb-band" aria-labelledby="swb-note-heading">
          <h2 id="swb-note-heading" className="swb-band__heading">
            Note on the piece
          </h2>
          <div className="swb-band__body swb-note">
            <p>
              For the 2023 Science Without Borders® Challenge, I wanted to shift
              the point of view from looking at marine life to being looked back
              at. <cite>Experiencing Perspectives</cite> fills the frame with a
              single sea turtle eye, using the iris to mirror the human presence
              pressing on its ocean habitat.
            </p>
            <p>
              Every scale, reflection, and highlight was built slowly in layered
              colored pencil. The drawing was selected as a Top 15 Finalist out
              of 1,200+ international submissions in the Khaled bin Sultan
              Living Oceans Foundation’s annual ocean conservation art
              competition.
            </p>
          </div>
        </section>

        <section
          className="swb-band swb-band--quiet"
          aria-labelledby="swb-process-heading"
        >
          <h2 id="swb-process-heading" className="swb-band__heading">
            In progress
          </h2>
          <div className="swb-band__body swb-process">
            <figure className="swb-plate">
              <button
                type="button"
                className="swb-plate__trigger swb-plate__trigger--wip"
                data-node-id={PLATES[1].id}
                onClick={() => setActiveIndex(1)}
                aria-label="Inspect Plate II: Studio work in progress in full view"
              >
                <img
                  className="swb-plate__img"
                  src={PLATES[1].src}
                  alt={PLATES[1].alt}
                  width={4096}
                  height={3072}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption className="swb-plate__caption">
                <span className="swb-plate__caption-main">
                  <span className="swb-plate__num">Plate II</span>
                  <span>
                    Studio desk while layering colored pencil details
                  </span>
                </span>
                <span className="swb-plate__inspect">Open full plate</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          className="swb-band swb-band--quiet"
          aria-labelledby="swb-exhibition-heading"
        >
          <h2 id="swb-exhibition-heading" className="swb-band__heading">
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
            <div className="swb-colophon__text">
              <p className="swb-colophon__org">
                Khaled bin Sultan Living Oceans Foundation
              </p>
              <p className="swb-colophon__sub">
                Science Without Borders® Challenge, 2023
              </p>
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
