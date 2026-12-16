import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lightbox } from './Lightbox';

const TOTAL_PAGES = 24;

function pageUrl(pageNum: number): string {
  return `/notebook/page-${String(pageNum).padStart(2, '0')}.jpg`;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

interface Spread {
  left: number | null;
  right: number | null;
}

function buildSpreads(): Spread[] {
  const list: Spread[] = [{ left: null, right: 1 }];
  for (let p = 2; p <= TOTAL_PAGES - 1; p += 2) {
    list.push({ left: p, right: p + 1 <= TOTAL_PAGES ? p + 1 : null });
  }
  if (TOTAL_PAGES % 2 === 0) {
    list.push({ left: TOTAL_PAGES, right: null });
  }
  return list;
}

interface FlipState {
  dir: 'next' | 'prev';
  from: number;
  to: number;
  active: boolean;
}

export function InteractiveNotebook() {
  const spreads = useMemo(buildSpreads, []);
  const zoomItems = useMemo(
    () =>
      Array.from({ length: TOTAL_PAGES }, (_, idx) => {
        const pageNum = idx + 1;
        return {
          src: pageUrl(pageNum),
          alt: `Team D’Artagnan engineering notebook, page ${pageNum} of ${TOTAL_PAGES}`,
          caption: 'Team D’Artagnan engineering notebook',
        };
      }),
    [],
  );

  const [spreadIdx, setSpreadIdx] = useState(0);
  const [singlePage, setSinglePage] = useState(1);
  const [isMobileView, setIsMobileView] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 740 : false,
  );
  const [flip, setFlip] = useState<FlipState | null>(null);
  const [zoomPage, setZoomPage] = useState<number | null>(null);

  const flipTimerRef = useRef<number | null>(null);
  const swipeStartRef = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => {
      setIsMobileView(window.innerWidth < 740);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Preload adjacent pages for instant page turns
  useEffect(() => {
    const pagesToPreload = new Set<number>([1, 2, 3]);
    if (!isMobileView) {
      for (let offset = -2; offset <= 2; offset++) {
        const s = spreads[spreadIdx + offset];
        if (s?.left) pagesToPreload.add(s.left);
        if (s?.right) pagesToPreload.add(s.right);
      }
    } else {
      for (let p = singlePage - 2; p <= singlePage + 2; p++) {
        if (p >= 1 && p <= TOTAL_PAGES) pagesToPreload.add(p);
      }
    }
    pagesToPreload.forEach((p) => {
      const img = new Image();
      img.src = pageUrl(p);
    });
  }, [spreadIdx, singlePage, isMobileView, spreads]);

  const commitFlip = useCallback(
    (targetIdx: number, dir: 'next' | 'prev') => {
      if (flip) return;
      if (targetIdx < 0 || targetIdx >= spreads.length || targetIdx === spreadIdx) {
        return;
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        setSpreadIdx(targetIdx);
        const s = spreads[targetIdx];
        setSinglePage(s.left ?? s.right ?? 1);
        return;
      }

      setFlip({ dir, from: spreadIdx, to: targetIdx, active: false });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFlip((curr) => (curr ? { ...curr, active: true } : null));
        });
      });

      flipTimerRef.current = window.setTimeout(() => {
        setSpreadIdx(targetIdx);
        const s = spreads[targetIdx];
        setSinglePage(s.left ?? s.right ?? 1);
        setFlip(null);
      }, 520);
    },
    [flip, spreadIdx, spreads],
  );

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const goNext = useCallback(() => {
    if (!isMobileView) {
      commitFlip(spreadIdx + 1, 'next');
    } else {
      setSinglePage((p) => {
        const next = Math.min(TOTAL_PAGES, p + 1);
        const idx = spreads.findIndex((s) => s.left === next || s.right === next);
        if (idx >= 0) setSpreadIdx(idx);
        return next;
      });
    }
  }, [isMobileView, spreadIdx, commitFlip, spreads]);

  const goPrev = useCallback(() => {
    if (!isMobileView) {
      commitFlip(spreadIdx - 1, 'prev');
    } else {
      setSinglePage((p) => {
        const prev = Math.max(1, p - 1);
        const idx = spreads.findIndex((s) => s.left === prev || s.right === prev);
        if (idx >= 0) setSpreadIdx(idx);
        return prev;
      });
    }
  }, [isMobileView, spreadIdx, commitFlip, spreads]);

  const closeBook = useCallback(() => {
    if (flipTimerRef.current) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
    setFlip(null);
    setSpreadIdx(0);
    setSinglePage(1);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || zoomPage !== null) return;
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, zoomPage]);

  const currentSpread = spreads[spreadIdx];
  const isClosedCover = !isMobileView
    ? !flip && spreadIdx === 0
    : singlePage === 1;
  const isClosedBack = !isMobileView && !flip && currentSpread.right === null;

  const canPrev = !isMobileView ? spreadIdx > 0 : singlePage > 1;
  const canNext = !isMobileView
    ? spreadIdx < spreads.length - 1
    : singlePage < TOTAL_PAGES;

  const baseLeftPage = flip
    ? flip.dir === 'next'
      ? spreads[flip.from].left
      : spreads[flip.to].left
    : currentSpread.left;

  const baseRightPage = flip
    ? flip.dir === 'next'
      ? spreads[flip.to].right
      : spreads[flip.from].right
    : currentSpread.right;

  const leafFrontPage = flip
    ? flip.dir === 'next'
      ? spreads[flip.from].right
      : spreads[flip.from].left
    : null;

  const leafBackPage = flip
    ? flip.dir === 'next'
      ? spreads[flip.to].left
      : spreads[flip.to].right
    : null;

  const handleTouchStart = (e: React.PointerEvent) => {
    swipeStartRef.current = e.clientX;
  };

  const handleTouchEnd = (e: React.PointerEvent) => {
    if (swipeStartRef.current === null) return;
    const dx = e.clientX - swipeStartRef.current;
    swipeStartRef.current = null;
    if (dx < -45 && canNext) {
      goNext();
    } else if (dx > 45 && canPrev) {
      goPrev();
    }
  };

  const pageCounter = isMobileView
    ? `${pad2(singlePage)} / ${TOTAL_PAGES}`
    : currentSpread.left && currentSpread.right
      ? `${pad2(currentSpread.left)}–${pad2(currentSpread.right)} / ${TOTAL_PAGES}`
      : currentSpread.right
        ? `${pad2(currentSpread.right)} / ${TOTAL_PAGES}`
        : `${pad2(currentSpread.left ?? TOTAL_PAGES)} / ${TOTAL_PAGES}`;

  return (
    <div
      className="notebook-bare"
      data-node-id="14:102"
      onPointerDown={handleTouchStart}
      onPointerUp={handleTouchEnd}
    >
      {/* CLOSED COVER: physical hardcover resting on paper */}
      {isClosedCover ? (
        <div className="notebook-closed-wrap">
          <button
            type="button"
            className="notebook-cover-btn"
            onClick={goNext}
            aria-label="Open engineering notebook (24 pages)"
          >
            <div className="notebook-cover-underlay" aria-hidden="true">
              <img src={pageUrl(2)} alt="" draggable={false} />
            </div>
            <div className="notebook-cover-front">
              <img
                src={pageUrl(1)}
                alt="MakeX Team D’Artagnan engineering notebook cover"
                draggable={false}
              />
            </div>
          </button>

          <div className="notebook-closed-bar">
            <button
              type="button"
              className="notebook-invite"
              onClick={goNext}
            >
              Open notebook
            </button>
            <span className="notebook-whisper__sep" aria-hidden="true" />
            <span className="notebook-invite__meta">01 / {TOTAL_PAGES}</span>
          </div>
        </div>
      ) : !isMobileView ? (
        /* OPEN 2-PAGE 3D SPREAD */
        <div className="notebook-open-wrap">
          <div className={`book-3d${isClosedBack ? ' is-back' : ''}`}>
            <div
              className={`book-slot book-slot--left${baseLeftPage ? ' has-page' : ''}`}
              onClick={() => {
                if (canPrev) goPrev();
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && canPrev) {
                  e.preventDefault();
                  goPrev();
                }
              }}
              role={baseLeftPage && canPrev ? 'button' : undefined}
              tabIndex={baseLeftPage && canPrev ? 0 : undefined}
              aria-label={
                baseLeftPage ? `Page ${baseLeftPage}, turn back` : undefined
              }
            >
              {baseLeftPage && (
                <div className="book-page book-page--left">
                  <img
                    src={pageUrl(baseLeftPage)}
                    alt={`Engineering notebook page ${baseLeftPage}`}
                    draggable={false}
                  />
                  <button
                    type="button"
                    className="book-page__zoom"
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomPage(baseLeftPage);
                    }}
                    aria-label={`Zoom page ${baseLeftPage}`}
                  >
                    Zoom
                  </button>
                </div>
              )}
            </div>

            <div
              className={`book-slot book-slot--right${baseRightPage ? ' has-page' : ''}`}
              onClick={() => {
                if (canNext) goNext();
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && canNext) {
                  e.preventDefault();
                  goNext();
                }
              }}
              role={baseRightPage && canNext ? 'button' : undefined}
              tabIndex={baseRightPage && canNext ? 0 : undefined}
              aria-label={
                baseRightPage
                  ? `Page ${baseRightPage}, turn forward`
                  : undefined
              }
            >
              {baseRightPage && (
                <div className="book-page book-page--right">
                  <img
                    src={pageUrl(baseRightPage)}
                    alt={`Engineering notebook page ${baseRightPage}`}
                    draggable={false}
                  />
                  <button
                    type="button"
                    className="book-page__zoom"
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomPage(baseRightPage);
                    }}
                    aria-label={`Zoom page ${baseRightPage}`}
                  >
                    Zoom
                  </button>
                </div>
              )}
            </div>

            {!isClosedBack && <div className="book-spine" aria-hidden="true" />}

            {flip && (
              <div
                className={`book-leaf book-leaf--${flip.dir}${flip.active ? ' is-turned' : ''}`}
                aria-hidden="true"
              >
                <div className="book-leaf__face book-leaf__face--front">
                  {leafFrontPage ? (
                    <img src={pageUrl(leafFrontPage)} alt="" draggable={false} />
                  ) : (
                    <div className="book-leaf__blank" />
                  )}
                </div>
                <div className="book-leaf__face book-leaf__face--back">
                  {leafBackPage ? (
                    <img src={pageUrl(leafBackPage)} alt="" draggable={false} />
                  ) : (
                    <div className="book-leaf__blank" />
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="notebook-whisper" aria-label="Notebook controls">
            <div className="notebook-whisper__group">
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={goPrev}
                disabled={!canPrev}
              >
                Previous
              </button>
              <span
                className="notebook-whisper__count"
                aria-live="polite"
              >
                {pageCounter}
              </span>
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={goNext}
                disabled={!canNext}
              >
                Next
              </button>
            </div>

            <div className="notebook-whisper__group">
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={() =>
                  setZoomPage(currentSpread.right ?? currentSpread.left ?? 1)
                }
              >
                Zoom
              </button>
              <span className="notebook-whisper__sep" aria-hidden="true" />
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={closeBook}
              >
                Close
              </button>
              <span
                className="notebook-keys"
                aria-hidden="true"
                title="Use arrow keys to flip pages"
              >
                <kbd>←</kbd>
                <kbd>→</kbd>
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* MOBILE OPEN SINGLE-PAGE VIEW */
        <div className="notebook-open-wrap">
          <div
            className="book-single"
            onClick={() => (canNext ? goNext() : closeBook())}
          >
            <div className="book-page book-page--single">
              <img
                key={singlePage}
                src={pageUrl(singlePage)}
                alt={`Engineering notebook page ${singlePage}`}
                draggable={false}
              />
            </div>
          </div>

          <div className="notebook-whisper" aria-label="Notebook controls">
            <div className="notebook-whisper__group">
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={goPrev}
                disabled={!canPrev}
              >
                Previous
              </button>
              <span
                className="notebook-whisper__count"
                aria-live="polite"
              >
                {pageCounter}
              </span>
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={goNext}
                disabled={!canNext}
              >
                Next
              </button>
            </div>

            <div className="notebook-whisper__group">
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={() => setZoomPage(singlePage)}
              >
                Zoom
              </button>
              <span className="notebook-whisper__sep" aria-hidden="true" />
              <button
                type="button"
                className="nb-whisper-btn"
                onClick={closeBook}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Lightbox
        items={zoomItems}
        index={zoomPage !== null ? zoomPage - 1 : null}
        onClose={() => setZoomPage(null)}
        onIndexChange={(idx) => setZoomPage(idx + 1)}
        label="Page"
      />
    </div>
  );
}
