import { useEffect, useRef, useState } from 'react';
import type { ExhibitRoute } from '../App';
import hand1Img from '../assets/hand1.png';
import hand2Img from '../assets/hand2.png';
import handsDiceImg from '../assets/hands-dice.png';
import artEmbraceImg from '../assets/art-embrace.png';
import upsolveLogoImg from '../assets/upsolve-logo.png';
import janeStreetLogoSvg from '../assets/jane-street-logo.svg';
import janeStreet1Img from '../assets/jane-street-1.png';
import janeStreet2Img from '../assets/jane-street-2.png';
import janeStreet3Img from '../assets/jane-street-3.png';
import dostLogoImg from '../assets/dost-logo.png';
import dost1Img from '../assets/dost-1.png';
import dost2Img from '../assets/dost-2.png';
import dost3Img from '../assets/dost-3.png';
import makexLogoImg from '../assets/makex-logo.png';
import makex1Img from '../assets/makex-1.png';
import makex3Img from '../assets/makex-3.png';
import swbLogoImg from '../assets/swb-logo.png';
import swbArtworkImg from '../assets/swb-artwork.png';
import swbWipImg from '../assets/swb-wip.png';
import nailongImg from '../assets/nailong.png';
import { JOURNAL_ENTRIES, PROFILE } from '../data/journalData';

interface HorizontalJournalProps {
  initialProgress: number;
  scrollHomeNonce: number;
  onProgressChange: (progress: number) => void;
  onPastHeroChange: (pastHero: boolean) => void;
  onOpenExhibit: (target: ExhibitRoute) => void;
  onOpenEntry: (slug: string) => void;
}

const VERTICAL_ASPECT_THRESHOLD = 1.05;

function checkIsVertical() {
  if (typeof window === 'undefined') return false;
  return (
    window.innerWidth / Math.max(1, window.innerHeight) <
    VERTICAL_ASPECT_THRESHOLD
  );
}

const clamp = (val: number, min: number, max: number) =>
  Math.max(min, Math.min(max, val));

export function HorizontalJournal({
  initialProgress,
  scrollHomeNonce,
  onProgressChange,
  onPastHeroChange,
  onOpenExhibit,
  onOpenEntry,
}: HorizontalJournalProps) {
  const [isVertical, setIsVertical] = useState<boolean>(checkIsVertical);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const stickmanRef = useRef<HTMLDivElement>(null);
  const pastHeroStateRef = useRef<boolean | null>(null);
  const prevXRef = useRef(0);
  const runnerMovingRef = useRef(false);
  const runnerFacingLeftRef = useRef(false);
  const stopHoldFramesRef = useRef(0);

  // Parallax layer refs (hero + standalone artworks only; exhibit items & captions stay locked)
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroBioRef = useRef<HTMLDivElement>(null);
  const heroHandRef = useRef<HTMLDivElement>(null);
  const diceRef = useRef<HTMLDivElement>(null);
  const embraceRef = useRef<HTMLDivElement>(null);
  const hand2Ref = useRef<HTMLDivElement>(null);

  const targetXRef = useRef(0);
  const currentXRef = useRef(0);
  const maxScrollRef = useRef(0);
  const latestProgressRef = useRef(initialProgress);

  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startTargetX: 0,
    moved: false,
  });

  useEffect(() => {
    const handleAspectResize = () => {
      const next = checkIsVertical();
      setIsVertical((prev) => (prev !== next ? next : prev));
    };
    window.addEventListener('resize', handleAspectResize);
    return () => window.removeEventListener('resize', handleAspectResize);
  }, []);

  const resetParallaxTransforms = () => {
    const els = [
      heroTitleRef.current,
      heroBioRef.current,
      heroHandRef.current,
      diceRef.current,
      embraceRef.current,
      hand2Ref.current,
    ];
    for (const el of els) {
      if (el) el.style.transform = '';
    }
  };

  // Smoothly scroll back to start when clicking the top-left ARCHIE JUNIO logo
  useEffect(() => {
    if (scrollHomeNonce === 0) return;
    if (isVertical) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      targetXRef.current = 0;
    }
  }, [scrollHomeNonce, isVertical]);

  // =========================================================
  // LANDSCAPE MODE: Smooth Right-to-Left Horizontal Scroll + Parallax
  // =========================================================
  useEffect(() => {
    if (isVertical) return;

    document.body.classList.add('is-horizontal');
    document.body.classList.remove('is-vertical', 'is-subpage');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const computeBounds = (useSavedProgress = false) => {
      const trackWidth = trackRef.current?.scrollWidth ?? window.innerWidth;
      const maxScroll = Math.max(0, trackWidth - window.innerWidth);
      const prevMax = maxScrollRef.current;
      maxScrollRef.current = maxScroll;

      if (useSavedProgress) {
        const px = clamp(latestProgressRef.current * maxScroll, 0, maxScroll);
        targetXRef.current = px;
        currentXRef.current = px;
      } else if (prevMax > 0) {
        const ratio = currentXRef.current / prevMax;
        targetXRef.current = clamp(ratio * maxScroll, 0, maxScroll);
        currentXRef.current = targetXRef.current;
      } else {
        targetXRef.current = clamp(targetXRef.current, 0, maxScroll);
        currentXRef.current = clamp(currentXRef.current, 0, maxScroll);
      }
    };

    computeBounds(true);

    const getRelOffset = (el: HTMLElement | null) => {
      if (!el || !trackRef.current) return 0;
      const rect = el.getBoundingClientRect();
      const vw = window.innerWidth || 1;
      const center = rect.left + rect.width / 2;
      return clamp((center - vw / 2) / vw, -1.4, 1.4);
    };

    let rafId = 0;
    const tick = () => {
      const diff = targetXRef.current - currentXRef.current;
      if (Math.abs(diff) > 0.08) {
        currentXRef.current += diff * 0.1;
      } else {
        currentXRef.current = targetXRef.current;
      }

      mouseCurrentRef.current.x +=
        (mouseTargetRef.current.x - mouseCurrentRef.current.x) * 0.08;
      mouseCurrentRef.current.y +=
        (mouseTargetRef.current.y - mouseCurrentRef.current.y) * 0.08;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-currentXRef.current}px, 0, 0)`;
      }

      const maxScroll = maxScrollRef.current;
      const progress = maxScroll > 0 ? currentXRef.current / maxScroll : 0;
      latestProgressRef.current = progress;
      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${progress * 100}%`;
      }
      onProgressChange(progress);

      // Show persistent top-left ARCHIE JUNIO mini logo once scrolled past hero
      const vw = window.innerWidth || 1;
      const isPast = currentXRef.current > vw * 0.34;
      if (pastHeroStateRef.current !== isPast) {
        pastHeroStateRef.current = isPast;
        onPastHeroChange(isPast);
      }

      // Desktop flat-surface Stickman runner (runs when scrolling, idles when stopped)
      const velocity = currentXRef.current - prevXRef.current;
      prevXRef.current = currentXRef.current;

      if (stickmanRef.current) {
        const travelWidth = Math.max(0, vw - 88);
        const runnerX = 12 + progress * travelWidth;
        if (Math.abs(velocity) > 0.45) {
          stopHoldFramesRef.current = 0;
          runnerFacingLeftRef.current = velocity < 0;
          if (!runnerMovingRef.current) {
            runnerMovingRef.current = true;
            stickmanRef.current.dataset.state = 'run';
          }
        } else {
          stopHoldFramesRef.current += 1;
          if (runnerMovingRef.current && stopHoldFramesRef.current > 6) {
            runnerMovingRef.current = false;
            stickmanRef.current.dataset.state = 'idle';
          }
        }
        const scaleX = runnerFacingLeftRef.current ? -1 : 1;
        stickmanRef.current.style.transform = `translate3d(${runnerX.toFixed(1)}px, 0, 0) scaleX(${scaleX})`;
      }

      if (!prefersReducedMotion) {
        const heroScrollRatio = clamp(currentXRef.current / vw, 0, 1.3);
        const mx = mouseCurrentRef.current.x;
        const my = mouseCurrentRef.current.y;

        if (heroTitleRef.current) {
          const tx = heroScrollRatio * vw * 0.14 + mx * 7;
          const ty = my * 4;
          heroTitleRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
        }
        if (heroBioRef.current) {
          const tx = heroScrollRatio * vw * 0.22 + mx * 11;
          const ty = my * 6;
          heroBioRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
        }
        if (heroHandRef.current) {
          const tx = -heroScrollRatio * vw * 0.08 - mx * 14;
          const ty = -my * 6;
          heroHandRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
        }

        const applyHorizontalParallax = (
          el: HTMLElement | null,
          factorX: number,
          factorY = 0,
        ) => {
          if (!el) return;
          const rel = getRelOffset(el.parentElement);
          const tx = rel * vw * factorX;
          const ty = rel * 24 * factorY;
          el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
        };

        applyHorizontalParallax(diceRef.current, -0.06, 0);
        applyHorizontalParallax(embraceRef.current, -0.055, 0);
        applyHorizontalParallax(hand2Ref.current, -0.065, -0.25);
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      let delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

      if (e.deltaMode === 1) {
        delta *= 32;
      } else if (e.deltaMode === 2) {
        delta *= window.innerHeight;
      }

      targetXRef.current = clamp(
        targetXRef.current + delta * 1.15,
        0,
        maxScrollRef.current,
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseTargetRef.current.x =
        (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      mouseTargetRef.current.y =
        (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const step = window.innerWidth * 0.35;
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault();
          targetXRef.current = clamp(
            targetXRef.current + step,
            0,
            maxScrollRef.current,
          );
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          targetXRef.current = clamp(
            targetXRef.current - step,
            0,
            maxScrollRef.current,
          );
          break;
        case 'PageDown':
          e.preventDefault();
          targetXRef.current = clamp(
            targetXRef.current + window.innerWidth * 0.85,
            0,
            maxScrollRef.current,
          );
          break;
        case 'PageUp':
          e.preventDefault();
          targetXRef.current = clamp(
            targetXRef.current - window.innerWidth * 0.85,
            0,
            maxScrollRef.current,
          );
          break;
        case 'Home':
          e.preventDefault();
          targetXRef.current = 0;
          break;
        case 'End':
          e.preventDefault();
          targetXRef.current = maxScrollRef.current;
          break;
      }
    };

    const handleResize = () => computeBounds(false);

    const resizeObserver = new ResizeObserver(() => computeBounds(false));
    if (trackRef.current) {
      resizeObserver.observe(trackRef.current);
    }

    const viewport = viewportRef.current;
    viewport?.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      viewport?.removeEventListener('wheel', handleWheel);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      resetParallaxTransforms();
    };
  }, [isVertical, onProgressChange, onPastHeroChange]);

  // =========================================================
  // PORTRAIT / MOBILE MODE: Top-Down Vertical Scroll + Parallax
  // =========================================================
  useEffect(() => {
    if (!isVertical) return;

    document.body.classList.remove('is-horizontal', 'is-subpage');
    document.body.classList.add('is-vertical');
    resetParallaxTransforms();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const maxY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    if (latestProgressRef.current > 0 && maxY > 0) {
      window.scrollTo({ top: latestProgressRef.current * maxY });
    }

    let rafPending = false;
    const updateVerticalParallax = () => {
      rafPending = false;
      const scrollY = window.scrollY;
      const docMax = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = clamp(scrollY / docMax, 0, 1);
      latestProgressRef.current = progress;
      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${progress * 100}%`;
      }
      onProgressChange(progress);

      const vh = window.innerHeight || 1;
      const isPast = scrollY > vh * 0.34;
      if (pastHeroStateRef.current !== isPast) {
        pastHeroStateRef.current = isPast;
        onPastHeroChange(isPast);
      }

      if (prefersReducedMotion) return;

      const heroRatio = clamp(scrollY / vh, 0, 1.2);
      if (heroTitleRef.current) {
        heroTitleRef.current.style.transform = `translate3d(0, ${(heroRatio * -24).toFixed(1)}px, 0)`;
      }
      if (heroBioRef.current) {
        heroBioRef.current.style.transform = `translate3d(0, ${(heroRatio * -36).toFixed(1)}px, 0)`;
      }
      if (heroHandRef.current) {
        heroHandRef.current.style.transform = `translate3d(0, ${(heroRatio * 28).toFixed(1)}px, 0)`;
      }

      const applyVerticalOffset = (el: HTMLElement | null, strength: number) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const rel = clamp((rect.top + rect.height / 2 - vh / 2) / vh, -1.2, 1.2);
        el.style.transform = `translate3d(0, ${(rel * strength).toFixed(1)}px, 0)`;
      };

      applyVerticalOffset(diceRef.current, -20);
      applyVerticalOffset(embraceRef.current, -18);
    };

    const handleScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateVerticalParallax);
      }
    };

    updateVerticalParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      resetParallaxTransforms();
    };
  }, [isVertical, onProgressChange, onPastHeroChange]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isVertical || e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startTargetX: targetXRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isVertical || !dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
      setIsDragging(true);
    }
    if (dragStateRef.current.moved) {
      targetXRef.current = clamp(
        dragStateRef.current.startTargetX - dx * 1.4,
        0,
        maxScrollRef.current,
      );
    }
  };

  const handlePointerUp = () => {
    if (isVertical) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  const guardDragClick = (e: React.MouseEvent) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleScrollCueClick = (e: React.MouseEvent) => {
    guardDragClick(e);
    if (isVertical) {
      galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else {
      targetXRef.current = clamp(window.innerWidth, 0, maxScrollRef.current);
    }
  };

  const handleBackToStart = (e: React.MouseEvent) => {
    guardDragClick(e);
    if (isVertical) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      targetXRef.current = 0;
    }
  };

  const handleExhibitClick = (e: React.MouseEvent, target: ExhibitRoute) => {
    guardDragClick(e);
    if (!dragStateRef.current.moved) {
      onOpenExhibit(target);
    }
  };

  const content = (
    <>
      {/* PANEL 1: FULL-VIEWPORT ADAPTIVE LANDING PAGE */}
      <section className="landing-panel" aria-label="Introduction">
        <header className="hero-header">
          <h1
            ref={heroTitleRef}
            className="hero-title parallax-layer"
            data-node-id="1:3"
          >
            <span>ARCHIE</span>
            <span>JUNIO</span>
          </h1>

          <div ref={heroBioRef} className="hero-bio-group parallax-layer">
            <p className="hero-bio-primary" data-node-id="4:16">
              I like robotics, competitive programming, and creating art
            </p>
            <p className="hero-bio-secondary" data-node-id="4:18">
              Based in Philippines, this is my journal
            </p>
          </div>
        </header>

        <div
          ref={heroHandRef}
          className="hero-hand parallax-layer"
          data-node-id="2:9"
        >
          <img
            src={hand1Img}
            alt="Pencil illustration of a hand wrapped in plastic"
            draggable={false}
          />
        </div>

        <button
          type="button"
          className="scroll-cue"
          data-node-id="2:11"
          onClick={handleScrollCueClick}
          aria-label={
            isVertical
              ? 'Scroll down to explore exhibits'
              : 'Scroll right to explore exhibits'
          }
        >
          <span>SCROLL</span>
          <span className="scroll-cue__arrow">{isVertical ? '↓' : '→'}</span>
        </button>
      </section>

      {/* PANEL 2: EXHIBITION GALLERY STRIP */}
      <div ref={galleryRef} className="gallery-strip">
        {/* EXHIBIT 1: UPSOLVE -> #/upsolve page */}
        <button
          type="button"
          className="exhibit-upsolve"
          onClick={(e) => handleExhibitClick(e, 'upsolve')}
          data-node-id="4:40"
          aria-label="Open UPsolve collective page"
        >
          <div className="exhibit-upsolve__artwork-wrap">
            <img
              className="exhibit-upsolve__artwork"
              src={upsolveLogoImg}
              alt="UPsolve emblem"
              draggable={false}
            />
            <span className="exhibit-upsolve__badge">
              <span className="exhibit-upsolve__badge-underline">
                UPsolve: Build. Compete. Pitch. Solve.
              </span>{' '}
              →
            </span>
          </div>

          <div className="exhibit-caption">
            <p className="exhibit-caption__title" data-node-id="4:39">
              Founder of UPsolve
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="4:65">
              The Collective That Competes &amp; Ships.
            </p>
          </div>
        </button>

        {/* EXHIBIT 2: JANE STREET -> #/jane-street */}
        <button
          type="button"
          className="exhibit-janestreet"
          onClick={(e) => handleExhibitClick(e, 'jane-street')}
          data-node-id="4:71"
          aria-label="Open Jane Street photo gallery"
        >
          <div className="exhibit-janestreet__logo-stage">
            <img
              className="exhibit-janestreet__svg"
              src={janeStreetLogoSvg}
              alt="Jane Street logo"
              draggable={false}
            />

            <div className="exhibit-peek exhibit-peek--center" aria-hidden="true">
              <div className="peek-card peek-card--1">
                <img src={janeStreet1Img} alt="" draggable={false} />
              </div>
              <div className="peek-card peek-card--2">
                <img src={janeStreet2Img} alt="" draggable={false} />
              </div>
              <div className="peek-card peek-card--3">
                <img src={janeStreet3Img} alt="" draggable={false} />
              </div>
            </div>

            <span className="exhibit-badge">Open Photo Journal (4) →</span>
          </div>

          <div className="exhibit-janestreet__caption">
            <p className="exhibit-caption__title" data-node-id="4:73">
              Jane Street SEE ’26 (SWE Track)
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="4:74">
              1 of 20 across APAC · Hong Kong SAR
            </p>
          </div>
        </button>

        {/* ARTWORK 2: HANDS WITH DICE */}
        <div
          ref={diceRef}
          className="artwork-dice parallax-layer"
          data-node-id="4:26"
        >
          <img
            src={handsDiceImg}
            alt="Pencil drawing of hands tossing a die"
            draggable={false}
          />
        </div>

        {/* EXHIBIT 3: DOST BICOL RSTW - '24 -> #/dost-bicol */}
        <button
          type="button"
          className="exhibit-card exhibit-dost"
          onClick={(e) => handleExhibitClick(e, 'dost-bicol')}
          data-node-id="16:128"
          aria-label="Open DOST Bicol RSTW 2024 robotics exhibition gallery"
        >
          <div className="exhibit-card__stage exhibit-dost__stage">
            <img
              className="exhibit-card__logo exhibit-dost__logo"
              src={dostLogoImg}
              alt="2024 Bicol RSTW logo"
              draggable={false}
            />

            <div className="exhibit-peek exhibit-peek--center" aria-hidden="true">
              <div className="peek-card peek-card--1">
                <img src={dost1Img} alt="" draggable={false} />
              </div>
              <div className="peek-card peek-card--2">
                <img src={dost2Img} alt="" draggable={false} />
              </div>
              <div className="peek-card peek-card--3">
                <img src={dost3Img} alt="" draggable={false} />
              </div>
            </div>

            <span className="exhibit-badge">Open Robotics Gallery (5) →</span>
          </div>

          <div className="exhibit-caption exhibit-dost__caption">
            <p className="exhibit-caption__title" data-node-id="16:116">
              DOST BICOL RSTW - ‘24
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="16:117">
              Robotics Exhibitor
            </p>
          </div>
        </button>

        {/* EXHIBIT 4: MAKEX WORLD ROBOTICS COMPETITION - '23 -> #/makex */}
        <button
          type="button"
          className="exhibit-card exhibit-makex"
          onClick={(e) => handleExhibitClick(e, 'makex')}
          data-node-id="16:127"
          aria-label="Open MakeX World Robotics Competition interactive notebook and photos"
        >
          <div className="exhibit-card__stage exhibit-makex__stage">
            <img
              className="exhibit-card__logo exhibit-makex__logo"
              src={makexLogoImg}
              alt="MakeX Challenge Energy Innovator logo"
              draggable={false}
            />

            <div className="exhibit-peek exhibit-peek--center" aria-hidden="true">
              <div className="peek-card peek-card--1">
                <img src="/notebook/page-01.jpg" alt="" draggable={false} />
              </div>
              <div className="peek-card peek-card--2">
                <img src={makex1Img} alt="" draggable={false} />
              </div>
              <div className="peek-card peek-card--3">
                <img src={makex3Img} alt="" draggable={false} />
              </div>
            </div>

            <span className="exhibit-badge">
              Interactive Notebook (24p) &amp; Photos →
            </span>
          </div>

          <div className="exhibit-caption exhibit-makex__caption">
            <p className="exhibit-caption__title" data-node-id="14:97">
              MakeX World Robotics Competition - ‘23
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="14:98">
              Philippine Team · National Champion
            </p>
          </div>
        </button>

        {/* EXHIBIT 5: SCIENCE WITHOUT BORDERS CHALLENGE - '23 -> #/science-without-borders */}
        <button
          type="button"
          className="exhibit-card exhibit-swb"
          onClick={(e) => handleExhibitClick(e, 'science-without-borders')}
          data-node-id="16:132"
          aria-label="Open Science Without Borders Challenge 2023 artwork and finalist page"
        >
          <div className="exhibit-card__stage exhibit-swb__stage">
            <img
              className="exhibit-card__logo exhibit-swb__logo"
              src={swbLogoImg}
              alt="Khaled bin Sultan Living Oceans Foundation logo"
              draggable={false}
            />

            <div className="exhibit-peek exhibit-peek--swb" aria-hidden="true">
              <div className="peek-card peek-card--1">
                <img src={swbArtworkImg} alt="" draggable={false} />
              </div>
              <div className="peek-card peek-card--2">
                <img src={swbWipImg} alt="" draggable={false} />
              </div>
            </div>

            <span className="exhibit-badge">
              View Artwork &amp; Finalist Feature →
            </span>
          </div>

          <div className="exhibit-caption exhibit-swb__caption">
            <p className="exhibit-caption__title" data-node-id="16:133">
              Science Without Borders Challenge ’23
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="16:134">
              Top 15 Finalist out of 1200
            </p>
          </div>
        </button>

        {/* ARTWORK 3: PENCIL DRAWING EMBRACE (Figma 13:90) */}
        <div
          ref={embraceRef}
          className="artwork-embrace parallax-layer"
          data-node-id="13:90"
        >
          <img
            src={artEmbraceImg}
            alt="Pencil drawing of two masked healthcare workers embracing"
            draggable={false}
          />
        </div>

        {/* SELECTED WORKS, EXPERIENCE & HONORS INDEX */}
        <section
          className="archive-panel"
          aria-label="Selected works, experience, and honors"
        >
          <p className="archive-panel__eyebrow">More Works &amp; Honors</p>

          <div className="archive-list">
            {JOURNAL_ENTRIES.map((entry) => (
              <button
                key={entry.slug}
                type="button"
                className="archive-row"
                onClick={(e) => {
                  guardDragClick(e);
                  if (!dragStateRef.current.moved) {
                    onOpenEntry(entry.slug);
                  }
                }}
              >
                <div className="archive-row__main">
                  <span className="archive-row__title">{entry.title}</span>
                  <span className="archive-row__sub">{entry.subtitle}</span>
                </div>
                <div className="archive-row__meta">
                  <span className="archive-row__year">{entry.year}</span>
                  <span className="archive-row__arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ABOUT ME COUNTERPART (MOCKUP LAYOUT: BIG NAILONG LEFT, HEADLINE + VIDEOS RIGHT) */}
        <section
          className="about-panel"
          aria-label="About Archie Junio and drawing timelapses"
        >
          <div className="about-panel__top">
            <div className="about-nailong" aria-hidden="true">
              <img src={nailongImg} alt="" draggable={false} />
            </div>

            <div className="about-panel__right">
              <div className="about-panel__intro">
                <p className="about-panel__eyebrow">About Me</p>
                <h2 className="about-panel__headline">
                  Building software, robots, and art. Mostly just making fun
                  things.
                </h2>
              </div>

              <div
                className="about-corner-videos"
                aria-label="Ambient drawing process timelapses"
              >
                <div className="corner-video-frame">
                  <video
                    src="/timelapse/timelapse-1.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noremoteplayback"
                    preload="metadata"
                  />
                </div>
                <div className="corner-video-frame">
                  <video
                    src="/timelapse/timelapse-2.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noremoteplayback"
                    preload="metadata"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="about-card">
            <div className="about-card__col">
              <h3>Who this</h3>
              <p>
                Hey, I’m Archie Junio. I study Computer Science at the
                University of the Philippines Baguio as a DOST-SEI Merit and
                Aboitiz Future Leaders Scholar.
              </p>
            </div>

            <div className="about-card__col">
              <h3>What I build</h3>
              <p>
                I like building robots, solving competitive programming
                problems, writing OCaml and Python, and drawing portraits on the
                side.
              </p>
            </div>

            <div className="about-card__col">
              <h3>Off the clock</h3>
              <p>
                I love playing games, especially MOBAs and FPS games. I also
                love running to clear my head between builds, contests, and
                late-night sketches.
              </p>
            </div>

            <div className="about-card__col">
              <h3>Say hi</h3>
              <p>
                Always down to talk code, games, or cool projects. Find me on{' '}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={guardDragClick}
                >
                  LinkedIn
                </a>
                ,{' '}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={guardDragClick}
                >
                  GitHub
                </a>
                , or{' '}
                <a href={`mailto:${PROFILE.email}`} onClick={guardDragClick}>
                  email
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ARTWORK 4: REACHING HAND + CONTACT + BRING ME BACK TO THE START (Figma 2:10, 13:92) */}
        <div className="end-panel">
          <div
            ref={hand2Ref}
            className="artwork-hand2 parallax-layer"
            data-node-id="2:10"
          >
            <img
              src={hand2Img}
              alt="Pencil drawing of a reaching hand"
              draggable={false}
            />
          </div>

          <div className="end-contact">
            <p className="end-contact__edu">{PROFILE.education}</p>
            <p className="end-contact__scholars">{PROFILE.scholarships}</p>
            <div className="end-contact__links">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={guardDragClick}
              >
                LinkedIn ↗
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={guardDragClick}
              >
                GitHub ↗
              </a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${PROFILE.email}`} onClick={guardDragClick}>
                {PROFILE.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            className="back-to-start-btn"
            data-node-id="13:92"
            onClick={handleBackToStart}
          >
            {isVertical
              ? '↑ BRING ME BACK TO THE START'
              : '← BRING ME BACK TO THE START'}
          </button>
        </div>
      </div>
    </>
  );

  if (isVertical) {
    return (
      <main className="journal-vertical" data-layout="vertical">
        {content}
        <div className="scroll-progress-track" aria-hidden="true">
          <div ref={progressFillRef} className="scroll-progress-fill" />
        </div>
      </main>
    );
  }

  return (
    <main
      ref={viewportRef}
      className={`journal-viewport${isDragging ? ' is-dragging' : ''}`}
      data-layout="horizontal"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <div ref={trackRef} className="journal-track">
        {content}
      </div>

      {/* Desktop flat-surface running/idling thick stickman */}
      <div
        ref={stickmanRef}
        className="stickman-runner"
        data-state="idle"
        aria-hidden="true"
      />

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressFillRef} className="scroll-progress-fill" />
      </div>
    </main>
  );
}
