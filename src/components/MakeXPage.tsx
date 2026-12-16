import { useEffect, useMemo, useState } from 'react';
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

/* Zone references printed in the drawing border (desktop only) */
const ZONE_COLS = ['1', '2', '3', '4', '5', '6', '7', '8'];
const ZONE_ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];

/* Parts list: every row is a fact already on this page */
const PARTS = [
  { part: 'Challenge', spec: 'MakeX Challenge: Energy Innovator' },
  { part: 'Team', spec: 'Team D’Artagnan, 4 members, PSHS-BRC' },
  { part: 'Team ID', spec: 'X23500001', mono: true },
  { part: 'Placement', spec: 'Philippine National Champion' },
  { part: 'Finals', spec: 'World Finals, China' },
  { part: 'Firmware', spec: 'C++, Embedded C' },
  {
    part: 'Control',
    spec: 'Closed-loop PID, sensor fusion, autonomous navigation',
  },
  { part: 'Build log', spec: '24-page engineering notebook' },
];

/* Photographs as drawing views, in reading order */
const VIEWS = [
  {
    id: '14:104',
    label: 'View A',
    src: makex1Img,
    alt: 'D’Artagnan competition robot chassis and vertical lift mechanism',
    caption: 'D’Artagnan robot chassis and vertical lift stack',
    area: 'a',
  },
  {
    id: '16:108',
    label: 'View B',
    src: makex4Img,
    alt: 'Autonomous competition robot undergoing bench testing and calibration',
    caption: 'Pit tuning and autonomous run checks on the bench',
    area: 'b',
  },
  {
    id: '14:105',
    label: 'Detail C',
    src: makex2Img,
    alt: 'MakeX World Robotics Competition 2022–2023 Champion trophy',
    caption: 'MakeX Energy Innovator national championship trophy',
    area: 'c',
  },
  {
    id: '15:107',
    label: 'View D',
    src: makex3Img,
    alt: 'Philippine MakeX robotics team in varsity jackets during competition travel',
    caption: 'PSHS-BRC delegation at MakeX',
    area: 'd',
  },
  {
    id: '16:111',
    label: 'View E',
    src: makex5Img,
    alt: 'Makeblock Philippines Team delegates holding banner at the 2023 World Finals in Yantai, China',
    caption: 'Representing the Philippines at the World Finals in China',
    area: 'e',
  },
];

export function MakeXPage({ onBack }: MakeXPageProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxItems = useMemo(
    () =>
      VIEWS.map((view) => ({
        src: view.src,
        alt: view.alt,
        caption: `${view.label}. ${view.caption}`,
      })),
    [],
  );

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
    <div className="subpage makex">
      <SubpageNav onBack={onBack} exhibit="makex" />

      <main className="mx-sheet">
        {/* Drawing border: zone numbers and letters in the margin */}
        <div className="mx-zones mx-zones--top" aria-hidden="true">
          {ZONE_COLS.map((z) => (
            <span key={z}>{z}</span>
          ))}
        </div>
        <div className="mx-zones mx-zones--bottom" aria-hidden="true">
          {ZONE_COLS.map((z) => (
            <span key={z}>{z}</span>
          ))}
        </div>
        <div className="mx-zones mx-zones--left" aria-hidden="true">
          {ZONE_ROWS.map((z) => (
            <span key={z}>{z}</span>
          ))}
        </div>
        <div className="mx-zones mx-zones--right" aria-hidden="true">
          {ZONE_ROWS.map((z) => (
            <span key={z}>{z}</span>
          ))}
        </div>

        <div className="mx-frame">
          {/* Drawing title and general notes */}
          <header className="mx-head">
            <div className="mx-head__title">
              <p className="mx-dwg">
                <span>Dwg. no.</span> X23500001
              </p>
              <h1 className="mx-title">MakeX World Robotics Competition</h1>
              <p className="mx-standfirst">
                Philippine National Champion, then the World Finals in China
              </p>
            </div>

            <section className="mx-notes" aria-labelledby="mx-notes-heading">
              <h2 id="mx-notes-heading" className="mx-label">
                General notes
              </h2>
              <ol className="mx-notes__list">
                <li>
                  I captained our four-person robotics team, Team D’Artagnan
                  (X23500001), from PSHS-BRC.
                </li>
                <li>
                  We won the Philippine National Championship and went on to
                  represent the Philippines at the World Finals in China.
                </li>
                <li>
                  I wrote the control firmware in C++ and Embedded C:
                  closed-loop PID navigation, sensor fusion and the autonomous
                  match routines.
                </li>
                <li>
                  The build is documented in the 24-page engineering notebook,
                  attached below as the design log.
                </li>
              </ol>
            </section>
          </header>

          {/* Parts list */}
          <section className="mx-parts" aria-labelledby="mx-parts-heading">
            <h2 id="mx-parts-heading" className="mx-label">
              Parts list
            </h2>
            <table className="mx-parts__table">
              <thead>
                <tr>
                  <th scope="col" className="mx-parts__item">
                    Item
                  </th>
                  <th scope="col">Part</th>
                  <th scope="col">Description</th>
                </tr>
              </thead>
              <tbody>
                {PARTS.map((row, idx) => (
                  <tr key={row.part}>
                    <td className="mx-parts__item">
                      <span className="mx-balloon">{idx + 1}</span>
                    </td>
                    <th scope="row">{row.part}</th>
                    <td className={row.mono ? 'is-mono' : undefined}>
                      {row.spec}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Photographs as labelled views */}
          <section className="mx-views" aria-labelledby="mx-views-heading">
            <div className="mx-rule-head">
              <h2 id="mx-views-heading" className="mx-label">
                Views
              </h2>
              <p className="mx-rule-head__meta">A to E, not to scale</p>
            </div>

            <div className="mx-views__grid">
              {VIEWS.map((view, idx) => (
                <figure
                  key={view.id}
                  className={`mx-view mx-view--${view.area}`}
                  data-node-id={view.id}
                >
                  <button
                    type="button"
                    className="mx-view__frame"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Enlarge ${view.label}: ${view.caption}`}
                  >
                    <img
                      src={view.src}
                      alt={view.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  <figcaption className="mx-view__caption">
                    <span className="mx-view__label">{view.label}</span>
                    <span className="mx-view__text">{view.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Attached design log */}
          <section className="mx-log" aria-labelledby="mx-log-heading">
            <div className="mx-rule-head">
              <h2 id="mx-log-heading" className="mx-label">
                Attachment 1: design log
              </h2>
              <p className="mx-rule-head__meta">
                Engineering notebook, 24 pages, Team D’Artagnan
              </p>
            </div>

            <div className="mx-log__desk">
              <InteractiveNotebook />
            </div>
          </section>

          {/* Title block, bottom right as on any drawing sheet */}
          <div className="mx-titleblock-row">
            <p className="mx-titleblock-row__hint">
              Use the arrow keys or the controls to turn the notebook pages.
              Select a view to enlarge it.
            </p>

            <table className="mx-titleblock" aria-label="Title block">
              <tbody>
                <tr>
                  <td rowSpan={2} className="mx-tb__logo">
                    <img
                      src={makexLogoImg}
                      alt="MakeX Challenge Energy Innovator emblem"
                    />
                  </td>
                  <td colSpan={3} className="mx-tb__title">
                    <span className="mx-tb__key">Title</span>
                    <span className="mx-tb__val mx-tb__val--title">
                      MakeX World Robotics Competition
                    </span>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2}>
                    <span className="mx-tb__key">Challenge</span>
                    <span className="mx-tb__val">Energy Innovator</span>
                  </td>
                  <td>
                    <span className="mx-tb__key">Team</span>
                    <span className="mx-tb__val">D’Artagnan</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span className="mx-tb__key">Captain</span>
                    <span className="mx-tb__val">Archie Junio</span>
                  </td>
                  <td>
                    <span className="mx-tb__key">School</span>
                    <span className="mx-tb__val">PSHS-BRC</span>
                  </td>
                  <td>
                    <span className="mx-tb__key">Season</span>
                    <span className="mx-tb__val is-mono">2023</span>
                  </td>
                  <td>
                    <span className="mx-tb__key">Dwg. no.</span>
                    <span className="mx-tb__val is-mono">X23500001</span>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2} className="mx-tb__wide">
                    <span className="mx-tb__key">Attachment</span>
                    <span className="mx-tb__val">Notebook, 24 pp.</span>
                  </td>
                  <td>
                    <span className="mx-tb__key">Scale</span>
                    <span className="mx-tb__val">NTS</span>
                  </td>
                  <td>
                    <span className="mx-tb__key">Sheet</span>
                    <span className="mx-tb__val is-mono">1 of 1</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Lightbox
        items={lightboxItems}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </div>
  );
}
