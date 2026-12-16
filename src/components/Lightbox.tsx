import { useEffect, useRef } from 'react';

export interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
}

export interface LightboxProps {
  items: { src: string; alt: string; caption: string }[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
  /** Word used before the number, e.g. "Plate" for photographs, "Page" for the notebook. */
  label?: string;
}

export function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
  label = 'Plate',
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const isOpen =
    index !== null && items.length > 0 && index >= 0 && index < items.length;

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      wasOpenRef.current = true;
      dialogRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        previousFocusRef.current?.focus();
        previousFocusRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || index === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        e.stopImmediatePropagation();
        onIndexChange((index - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        e.stopImmediatePropagation();
        onIndexChange((index + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, index, items.length, onClose, onIndexChange]);

  if (!isOpen || index === null) {
    return null;
  }

  const current = items[index];
  const plateNumber = index + 1;
  const total = items.length;
  const numberText = `${label} ${plateNumber} of ${total}`;
  const captionText = current.caption
    ? `${numberText}: ${current.caption}`
    : numberText;

  const handlePrev = () => {
    onIndexChange((index - 1 + total) % total);
  };

  const handleNext = () => {
    onIndexChange((index + 1) % total);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={captionText}
      tabIndex={-1}
      onClick={handleBackdropClick}
    >
      <div className="lightbox__bar lightbox__bar--top">
        <button
          type="button"
          className="lightbox__control lightbox__close"
          onClick={onClose}
          aria-label={`Close ${label.toLowerCase()} viewer`}
        >
          Close
        </button>
      </div>

      <figure className="lightbox__stage" onClick={handleBackdropClick}>
        <img
          className="lightbox__img"
          src={current.src}
          alt={current.alt}
          draggable={false}
        />
      </figure>

      <div className="lightbox__bar lightbox__bar--bottom">
        <p className="lightbox__caption">
          <span className="lightbox__caption-num">{numberText}</span>
          {current.caption && <span>{current.caption}</span>}
        </p>
        {total > 1 && (
          <div className="lightbox__controls" aria-label={`${label} navigation`}>
            <button
              type="button"
              className="lightbox__control"
              onClick={handlePrev}
              aria-label={`Previous ${label.toLowerCase()}`}
            >
              Previous
            </button>
            <button
              type="button"
              className="lightbox__control"
              onClick={handleNext}
              aria-label={`Next ${label.toLowerCase()}`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Lightbox;
