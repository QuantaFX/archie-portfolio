interface BrandMarkProps {
  visible: boolean;
  onClick: () => void;
}

export function BrandMark({ visible, onClick }: BrandMarkProps) {
  return (
    <button
      type="button"
      className={`brand-mark${visible ? ' is-visible' : ''}`}
      onClick={onClick}
      aria-label="Archie Junio — Return to start"
      tabIndex={visible ? 0 : -1}
    >
      <span>ARCHIE</span>
      <span>JUNIO</span>
    </button>
  );
}
