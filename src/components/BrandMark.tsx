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
      aria-label="Archie Junio — Return to journal start"
      tabIndex={visible ? 0 : -1}
    >
      <span className="brand-mark__text">Archie Junio</span>
    </button>
  );
}
