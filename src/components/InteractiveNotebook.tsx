import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const TOTAL_PAGES = 24;

function pageUrl(pageNum: number): string {
  return `/notebook/page-${String(pageNum).padStart(2, '0')}.jpg`;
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
      }, 540);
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
    setFlip(null);
    setSpreadIdx(0);
    setSinglePage(1);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (zoomPage !== null) {
        if (e.key === 'Escape') {
          e.stopPropagation();
          setZoomPage(null);
        } else if (e.key === 'ArrowRight') {
          setZoomPage((p) => (p === null ? null : Math.min(TOTAL_PAGES, p + 1)));
        } else if (e.key === 'ArrowLeft') {
          setZoomPage((p) => (p === null ? null : Math.max(1, p - 1)));
        }
        return;
      }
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

  const pageLabel = isMobileView
    ? `Page ${singlePage} / ${TOTAL_PAGES}`
    : currentSpread.left && currentSpread.right
      ? `Pages ${currentSpread.left}–${currentSpread.right} / ${TOTAL_PAGES}`
      : currentSpread.right
        ? `Cover · ${TOTAL_PAGES} Pages`
        : `Back Cover · Page ${currentSpread.left}`;

  return (
    <section
      className="notebook-bare"
      aria-label="Engineering Notebook"
      data-node-id="14:102"
      onPointerDown={handleTouchStart}
      onPointerUp={handleTouchEnd}
    >
      {/* CLOSED COVER: Inviting physical hardcover resting directly on the gallery surface */}
      {isClosedCover ? (
        <div className="notebook-closed-wrap">
          <button
            type="button"
            className="notebook-cover-btn"
            onClick={goNext}
            aria-label="Open Engineering Notebook (24 pages)"
          >
            <div className="notebook-cover-underlay" aria-hidden="true">
              <img src={pageUrl(2)} alt="" draggable={false} />
            </div>
            <div className="notebook-cover-front">
              <img
                src={pageUrl(1)}
                alt="MakeX D’Artagnan Engineering Notebook Cover"
                draggable={false}
              />
            </div>
          </button>

          <button
            type="button"
            className="notebook-invite"
            onClick={goNext}
          >
            <span>Click to open notebook</span>
            <span className="notebook-invite__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      ) : !isMobileView ? (
        /* OPEN 2-PAGE 3D SPREAD FLOATING DIRECTLY ON #f4f4f4 */
        <div className="notebook-open-wrap">
          <div className={`book-3d${isClosedBack ? ' is-back' : ''}`}>
            <div
              className={`book-slot book-slot--left${baseLeftPage ? ' has-page' : ''}`}
              onClick={() => {
                if (canPrev) goPrev();
              }}
              role={baseLeftPage && canPrev ? 'button' : undefined}
              tabIndex={baseLeftPage && canPrev ? 0 : undefined}
              aria-label={
                baseLeftPage ? `Page ${baseLeftPage} — click to turn back` : undefined
              }
            >
              {baseLeftPage && (
                <div className="book-page book-page--left">
                  <img
                    src={pageUrl(baseLeftPage)}
                    alt={`Engineering Notebook Page ${baseLeftPage}`}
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
                    ⤢
                  </button>
                </div>
              )}
            </div>

            <div
              className={`book-slot book-slot--right${baseRightPage ? ' has-page' : ''}`}
              onClick={() => {
                if (canNext) goNext();
              }}
              role={baseRightPage && canNext ? 'button' : undefined}
              tabIndex={baseRightPage && canNext ? 0 : undefined}
              aria-label={
                baseRightPage
                  ? `Page ${baseRightPage} — click to turn forward`
                  : undefined
              }
            >
              {baseRightPage && (
                <div className="book-page book-page--right">
                  <img
                    src={pageUrl(baseRightPage)}
                    alt={`Engineering Notebook Page ${baseRightPage}`}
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
                    ⤢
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

          <div className="notebook-whisper">
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={goPrev}
              disabled={!canPrev}
              aria-label="Previous page"
            >
              ← Prev
            </button>
            <span className="notebook-whisper__count">{pageLabel}</span>
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={goNext}
              disabled={!canNext}
              aria-label="Next page"
            >
              Next →
            </button>
            <span className="notebook-whisper__sep" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={() =>
                setZoomPage(currentSpread.right ?? currentSpread.left ?? 1)
              }
            >
              Zoom ⤢
            </button>
            <span className="notebook-whisper__sep" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={closeBook}
            >
              Close
            </button>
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
                alt={`Engineering Notebook Page ${singlePage}`}
                draggable={false}
              />
            </div>
          </div>

          <div className="notebook-whisper">
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={goPrev}
              disabled={!canPrev}
            >
              ← Prev
            </button>
            <span className="notebook-whisper__count">{pageLabel}</span>
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={goNext}
              disabled={!canNext}
            >
              Next →
            </button>
            <span className="notebook-whisper__sep" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={() => setZoomPage(singlePage)}
            >
              Zoom ⤢
            </button>
            <span className="notebook-whisper__sep" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className="nb-whisper-btn"
              onClick={closeBook}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* HIGH-RES ZOOM MODAL */}
      {zoomPage !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Engineering Notebook Page ${zoomPage}`}
          onClick={() => setZoomPage(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setZoomPage(null)}
            aria-label="Close zoom view"
          >
            ×
          </button>

          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--prev"
            onClick={(e) => {
              e.stopPropagation();
              setZoomPage((p) => (p === null ? null : Math.max(1, p - 1)));
            }}
            aria-label="Previous page"
          >
            ←
          </button>

          <div
            className="lightbox__stage"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              className="lightbox__img lightbox__img--notebook"
              src={pageUrl(zoomPage)}
              alt={`Engineering Notebook Page ${zoomPage}`}
            />
            <p className="lightbox__caption">
              MakeX Engineering Notebook — Page {zoomPage} / {TOTAL_PAGES}
            </p>
          </div>

          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--next"
            onClick={(e) => {
              e.stopPropagation();
              setZoomPage((p) =>
                p === null ? null : Math.min(TOTAL_PAGES, p + 1),
              );
            }}
            aria-label="Next page"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
