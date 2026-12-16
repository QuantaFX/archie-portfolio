import type { ExhibitRoute } from '../App';

const EXHIBIT_ORDER: ExhibitRoute[] = [
  'upsolve',
  'jane-street',
  'dost-bicol',
  'makex',
  'science-without-borders',
];

type SubpageNavProps = {
  onBack: () => void;
} & (
  | { exhibit: ExhibitRoute; work?: never }
  | { work: { index: number; total: number }; exhibit?: never }
);

/**
 * Running header shared by every subpage: a single way back to the journal
 * on the left, and the page's place in the catalogue on the right.
 */
export function SubpageNav(props: SubpageNavProps) {
  const folio = props.exhibit
    ? `Exhibit ${EXHIBIT_ORDER.indexOf(props.exhibit) + 1} of ${EXHIBIT_ORDER.length}`
    : `Work ${props.work.index} of ${props.work.total}`;

  return (
    <nav className="subpage__nav" aria-label="Breadcrumb">
      <button type="button" className="subpage__back" onClick={props.onBack}>
        <span aria-hidden="true">←</span>
        <span>Journal</span>
      </button>
      <span className="subpage__folio">{folio}</span>
    </nav>
  );
}
