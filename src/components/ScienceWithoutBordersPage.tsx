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
    alt: 'Colored pencil drawing "Experiencing Perspectives": a close-up of a slender-snouted crocodile’s eye with a tear at its lower lid. Reflected in the green iris are industrial structures on one side and a figure holding a spear on the other.',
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
      {/* The room: one painted wall, one work, one label */}
      <div className="swb-wall">
        <SubpageNav onBack={onBack} exhibit="science-without-borders" />

        <main className="swb-room">
          <figure className="swb-hang">
            <button
              type="button"
              className="swb-frame"
              data-node-id={PLATES[0].id}
              onClick={() => setActiveIndex(0)}
              aria-label="Look closer: open Experiencing Perspectives in full view"
            >
              <span className="swb-frame__mat">
                <img
                  src={PLATES[0].src}
                  alt={PLATES[0].alt}
                  width={1500}
                  height={1106}
                  loading="eager"
                  fetchPriority="high"
                />
              </span>
            </button>
          </figure>

          <aside className="swb-label" aria-labelledby="swb-title">
            <p className="swb-label__artist">Archie Junio</p>
            <h1 id="swb-title" className="swb-label__title">
              <cite>Experiencing Perspectives</cite>, 2023
            </h1>
            <p className="swb-label__medium">Colored pencil</p>

            <p className="swb-label__text">
              A slender-snouted crocodile’s eye, close enough to fill the frame.
              A tear gathers at the lower lid; in the iris, industrial
              structures on one side and a figure holding a spear on the other.
            </p>

            <p className="swb-label__credit">
              Science Without Borders® Challenge, 2023
              <br />
              Khaled bin Sultan Living Oceans Foundation
            </p>
            <p className="swb-label__honor">
              Top 15 Finalist out of 1,200+ international entries
            </p>

            <a
              className="swb-label__link"
              href={FINALIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-node-id="16:140"
            >
              Official finalist feature
              <span aria-hidden="true"> ↗</span>
            </a>
          </aside>
        </main>
      </div>

      {/* Back of house: the studio file, on paper */}
      <section className="swb-file" aria-labelledby="swb-file-heading">
        <div className="swb-file__sheet">
          <h2 id="swb-file-heading" className="swb-file__tab">
            Studio file
          </h2>

          <header className="swb-file__head">
            <p className="swb-file__ref">
              <cite>Experiencing Perspectives</cite>
            </p>
            <p className="swb-file__meta">
              Archie Junio · Colored pencil · 2023
            </p>
          </header>

          <div className="swb-file__body">
            <div className="swb-file__exhibit">
              <figure className="swb-print">
                <button
                  type="button"
                  className="swb-print__mount"
                  data-node-id={PLATES[1].id}
                  onClick={() => setActiveIndex(1)}
                  aria-label="Open the studio photo of the drawing in progress in full view"
                >
                  <img
                    src={PLATES[1].src}
                    alt={PLATES[1].alt}
                    width={4096}
                    height={3072}
                    loading="lazy"
                    decoding="async"
                  />
                  <span
                    className="swb-print__corner swb-print__corner--tl"
                    aria-hidden="true"
                  />
                  <span
                    className="swb-print__corner swb-print__corner--tr"
                    aria-hidden="true"
                  />
                  <span
                    className="swb-print__corner swb-print__corner--bl"
                    aria-hidden="true"
                  />
                  <span
                    className="swb-print__corner swb-print__corner--br"
                    aria-hidden="true"
                  />
                </button>
                <figcaption className="swb-print__caption">
                  In progress: the studio desk while layering colored pencil
                  details.
                </figcaption>
              </figure>

              <div className="swb-credit">
                <img
                  className="swb-credit__mark"
                  src={swbLogoImg}
                  alt="Khaled bin Sultan Living Oceans Foundation"
                  width={400}
                  height={369}
                  loading="lazy"
                  decoding="async"
                />
                <p className="swb-credit__text">
                  <span className="swb-credit__term">Exhibition credit</span>
                  Khaled bin Sultan Living Oceans Foundation
                  <br />
                  Science Without Borders® Challenge, 2023
                </p>
              </div>
            </div>

            <div className="swb-notes">
              <h3 className="swb-notes__heading">Note on the piece</h3>
              <p>
                For the 2023 Science Without Borders® Challenge, I wanted to
                turn the point of view around: not looking at an animal, but
                being looked back at. <cite>Experiencing Perspectives</cite>{' '}
                fills the frame with a single slender-snouted crocodile’s eye, a
                tear at its lid, and uses the iris to mirror the human presence
                pressing on its habitat.
              </p>
              <p>
                Every scale, reflection and highlight was built slowly in
                layered colored pencil. The drawing was selected as a Top 15
                Finalist out of 1,200+ international submissions in the Khaled
                bin Sultan Living Oceans Foundation’s annual ocean conservation
                art competition.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={PLATES}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </div>
  );
}
