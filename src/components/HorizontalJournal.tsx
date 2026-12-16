import { useEffect, useRef, useState } from 'react';
import type { ExhibitRoute } from '../App';
import hand1Img from '../assets/hand1.png';
import hand2Img from '../assets/hand2.png';
import handsDiceImg from '../assets/hands-dice.png';
import artEmbraceImg from '../assets/art-embrace.png';
import finaleDissolveBaseImg from '../assets/finale-dissolve-base.png';
import finaleDissolveBaseVerticalImg from '../assets/finale-dissolve-base-vertical.png';
import finaleLightPointerImg from '../assets/finale-light-pointer.png';
import finaleLightPointerVerticalImg from '../assets/finale-light-pointer-vertical.png';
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
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const pastHeroStateRef = useRef<boolean | null>(null);

  // Parallax layer refs (hero + standalone artworks only; exhibit items & captions stay locked)
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroBioRef = useRef<HTMLDivElement>(null);
  const heroHandRef = useRef<HTMLDivElement>(null);
  const diceRef = useRef<HTMLDivElement>(null);
  const finalePanelRef = useRef<HTMLElement>(null);
  const embraceRef = useRef<HTMLDivElement>(null);
  const dissolveRef = useRef<HTMLDivElement>(null);
  const handLightRef = useRef<HTMLDivElement>(null);
  const hand2Ref = useRef<HTMLDivElement>(null);
  const backToStartRef = useRef<HTMLButtonElement>(null);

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
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    window.addEventListener('resize', handleAspectResize);
    mql.addEventListener('change', handleMotionChange);
    return () => {
      window.removeEventListener('resize', handleAspectResize);
      mql.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const resetParallaxTransforms = () => {
    const els = [
      heroTitleRef.current,
      heroBioRef.current,
      heroHandRef.current,
      diceRef.current,
      embraceRef.current,
      dissolveRef.current,
      handLightRef.current,
      hand2Ref.current,
      backToStartRef.current,
    ];
    for (const el of els) {
      if (el) {
        el.style.transform = '';
        el.style.opacity = '';
      }
    }
    if (dissolveRef.current) {
      dissolveRef.current.style.removeProperty('--paint-x');
      dissolveRef.current.style.removeProperty('--paint-y');
    }
  };

  // Smoothly scroll back to start when clicking the top-left Archie Junio tab
  useEffect(() => {
    if (scrollHomeNonce === 0) return;
    if (isVertical) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    } else {
      targetXRef.current = 0;
    }
  }, [scrollHomeNonce, isVertical, prefersReducedMotion]);

  // =========================================================
  // LANDSCAPE MODE: Smooth Right-to-Left Horizontal Scroll + Parallax
  // =========================================================
  useEffect(() => {
    if (isVertical) return;

    document.body.classList.add('is-horizontal');
    document.body.classList.remove('is-vertical', 'is-subpage');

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
    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = clamp((now - lastTime) / 1000, 0.001, 0.08);
      lastTime = now;
      const smoothAlpha = prefersReducedMotion
        ? 1
        : 1 - Math.exp(-8.5 * dt);
      const mouseAlpha = 1 - Math.exp(-5.5 * dt);

      const diff = targetXRef.current - currentXRef.current;
      if (prefersReducedMotion || Math.abs(diff) <= 0.25) {
        currentXRef.current = targetXRef.current;
      } else {
        currentXRef.current += diff * smoothAlpha;
      }

      mouseCurrentRef.current.x +=
        (mouseTargetRef.current.x - mouseCurrentRef.current.x) * mouseAlpha;
      mouseCurrentRef.current.y +=
        (mouseTargetRef.current.y - mouseCurrentRef.current.y) * mouseAlpha;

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

        // Right-to-left painterly brush reveal on the finale dissolve backdrop as the user scrolls
        if (dissolveRef.current) {
          const dRect = dissolveRef.current.getBoundingClientRect();
          const seamScreenX = dRect.left + dRect.width * 0.061;
          const paintT = clamp((0.92 * vw - seamScreenX) / (0.6 * vw), 0, 1);
          if (paintT >= 1) {
            dissolveRef.current.style.setProperty('--paint-x', '-256px');
          } else {
            const brushScreenX =
              1.02 * vw - Math.pow(paintT, 1.35) * (0.98 * vw + 260);
            const paintX = clamp(brushScreenX - dRect.left, -256, dRect.width);
            dissolveRef.current.style.setProperty(
              '--paint-x',
              `${paintX.toFixed(1)}px`,
            );
          }
        }

        // Finale reach-out animation: Hand2 & the pointer-shaped (<) white splatter light move in exact lockstep from right to left
        const reachZone = Math.max(vw * 0.82, 650);
        const rawReach =
          maxScroll > 0
            ? clamp((currentXRef.current - (maxScroll - reachZone)) / reachZone, 0, 1)
            : 1;
        const reachEase = 1 - Math.pow(1 - rawReach, 1.65);

        const handScale = Math.min(window.innerHeight / 900, vw / 1180);
        const retractX = (1 - reachEase) * 520 * handScale;
        const retractY = (1 - reachEase) * 38 * handScale;
        const tiltDeg = (1 - reachEase) * 6.5;
        const scaleVal = 0.92 + reachEase * 0.08;

        if (hand2Ref.current) {
          hand2Ref.current.style.transform = `translate3d(${retractX.toFixed(2)}px, ${retractY.toFixed(2)}px, 0) rotate(${tiltDeg.toFixed(2)}deg) scale(${scaleVal.toFixed(4)})`;
        }

        // Exact fingertip horizontal shift (accounts for scale around right-center origin) so the '<' pointer splatter stays pixel-locked to the reaching fingertip
        if (handLightRef.current) {
          const handWidth = hand2Ref.current?.offsetWidth ?? 1034 * handScale;
          const tipShiftX = retractX + (1 - scaleVal) * handWidth;
          handLightRef.current.style.transform = `translate3d(${tipShiftX.toFixed(2)}px, 0, 0)`;
        }

        if (backToStartRef.current) {
          const cueT = clamp((rawReach - 0.55) / 0.45, 0, 1);
          const cueEase = 1 - Math.pow(1 - cueT, 2);
          backToStartRef.current.style.opacity = `${(0.18 + cueEase * 0.82).toFixed(3)}`;
          backToStartRef.current.style.transform = `translate3d(${((1 - cueEase) * 28).toFixed(1)}px, 0, 0)`;
        }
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
  }, [isVertical, prefersReducedMotion, onProgressChange, onPastHeroChange]);

  // =========================================================
  // PORTRAIT / MOBILE MODE: Top-Down Vertical Scroll + Parallax
  // =========================================================
  useEffect(() => {
    if (!isVertical) return;

    document.body.classList.remove('is-horizontal', 'is-subpage');
    document.body.classList.add('is-vertical');
    resetParallaxTransforms();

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

      // Vertical bottom-to-top painterly brush reveal on the finale dissolve backdrop
      if (dissolveRef.current) {
        const dRect = dissolveRef.current.getBoundingClientRect();
        const seamScreenY = dRect.top + dRect.height * 0.061;
        const vPaintT = clamp((0.92 * vh - seamScreenY) / (0.6 * vh), 0, 1);
        if (vPaintT >= 1) {
          dissolveRef.current.style.setProperty('--paint-y', '-216px');
        } else {
          const brushScreenY =
            1.02 * vh - Math.pow(vPaintT, 1.35) * (0.98 * vh + 220);
          const paintY = clamp(brushScreenY - dRect.top, -216, dRect.height);
          dissolveRef.current.style.setProperty(
            '--paint-y',
            `${paintY.toFixed(1)}px`,
          );
        }
      }

      // Vertical finale reach-up animation: Hand2 reaches upward from the bottom as user scrolls to the end
      const endDist = docMax - scrollY;
      const vReachZone = Math.max(vh * 0.85, 420);
      const vRaw = clamp(1 - endDist / vReachZone, 0, 1);
      const vEase = 1 - Math.pow(1 - vRaw, 2.4);
      const dropY = (1 - vEase) * 140;
      if (hand2Ref.current) {
        hand2Ref.current.style.transform = `translate3d(0, ${dropY.toFixed(1)}px, 0)`;
      }
      // Lock the upward-pointing vertical splatter wedge directly to Hand2's reach
      if (handLightRef.current) {
        handLightRef.current.style.transform = `translate3d(0, ${dropY.toFixed(1)}px, 0)`;
      }
      if (backToStartRef.current) {
        const cueT = clamp((vRaw - 0.4) / 0.6, 0, 1);
        backToStartRef.current.style.opacity = `${(0.25 + cueT * 0.75).toFixed(3)}`;
      }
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
  }, [isVertical, prefersReducedMotion, onProgressChange, onPastHeroChange]);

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
      galleryRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    } else {
      targetXRef.current = clamp(window.innerWidth, 0, maxScrollRef.current);
    }
  };

  const handleBackToStart = (e: React.MouseEvent) => {
    guardDragClick(e);
    if (isVertical) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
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
            <span>Archie</span>
            <span>Junio</span>
          </h1>

          <div ref={heroBioRef} className="hero-bio-group parallax-layer">
            <p className="hero-bio-primary" data-node-id="4:16">
              I like robotics, competitive programming, and drawing
            </p>
            <p className="hero-bio-secondary" data-node-id="4:18">
              Based in the Philippines — this is my journal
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
          <span>Scroll</span>
          <span className="scroll-cue__arrow" aria-hidden="true">
            {isVertical ? '↓' : '→'}
          </span>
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
          </div>

          <div className="exhibit-caption">
            <div className="exhibit-caption__meta">
              <span className="exhibit-caption__num">01</span>
              <span className="exhibit-caption__place">UP Baguio</span>
            </div>
            <p className="exhibit-caption__title" data-node-id="4:39">
              <span>UPsolve</span>
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="4:65">
              Founder, student engineering collective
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
          </div>

          <div className="exhibit-caption exhibit-janestreet__caption">
            <div className="exhibit-caption__meta">
              <span className="exhibit-caption__num">02</span>
              <span className="exhibit-caption__place">Hong Kong SAR, 2026</span>
            </div>
            <p className="exhibit-caption__title" data-node-id="4:73">
              <span>Jane Street SEE Program</span>
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="4:74">
              SWE Track, 1 of 20 across APAC — 4 photographs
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
          </div>

          <div className="exhibit-caption exhibit-dost__caption">
            <div className="exhibit-caption__meta">
              <span className="exhibit-caption__num">03</span>
              <span className="exhibit-caption__place">Bicol, 2024</span>
            </div>
            <p className="exhibit-caption__title" data-node-id="16:116">
              <span>DOST Bicol RSTW</span>
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="16:117">
              Robotics exhibitor — 5 photographs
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
          </div>

          <div className="exhibit-caption exhibit-makex__caption">
            <div className="exhibit-caption__meta">
              <span className="exhibit-caption__num">04</span>
              <span className="exhibit-caption__place">World Finals, 2023</span>
            </div>
            <p className="exhibit-caption__title" data-node-id="14:97">
              <span>MakeX World Robotics Competition</span>
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="14:98">
              Philippine Team, National Champion — 24-page notebook &amp; photos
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
          </div>

          <div className="exhibit-caption exhibit-swb__caption">
            <div className="exhibit-caption__meta">
              <span className="exhibit-caption__num">05</span>
              <span className="exhibit-caption__place">2023</span>
            </div>
            <p className="exhibit-caption__title" data-node-id="16:133">
              <span>Science Without Borders Challenge</span>
              <span className="exhibit-caption__ext" aria-hidden="true">
                →
              </span>
            </p>
            <p className="exhibit-caption__sub" data-node-id="16:134">
              Top 15 Finalist out of 1,200+ — artwork &amp; process
            </p>
          </div>
        </button>

        {/* FINALE: EMBRACE -> [TEXTURED DISSOLVE WITH MORE WORKS & ABOUT ME IN BETWEEN] -> SCROLL-DRIVEN REACHING HAND */}
        <section
          ref={finalePanelRef}
          className="finale-panel"
          aria-label="More works, about me, and closing artwork"
        >
          <div
            ref={dissolveRef}
            className="finale-dissolve parallax-layer"
            data-node-id="27:2"
            aria-hidden="true"
          >
            <img
              className="finale-dissolve__base"
              src={
                isVertical
                  ? finaleDissolveBaseVerticalImg
                  : finaleDissolveBaseImg
              }
              alt=""
              draggable={false}
            />
            <div
              ref={handLightRef}
              className="finale-light-pointer parallax-layer"
            >
              <img
                src={
                  isVertical
                    ? finaleLightPointerVerticalImg
                    : finaleLightPointerImg
                }
                alt=""
                draggable={false}
              />
            </div>
          </div>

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
          <div
            className="archive-panel"
            aria-label="Selected works, experience, and honors"
          >
            <div className="archive-panel__header">
              <h2 className="archive-panel__eyebrow">
                Selected works &amp; honors
              </h2>
              <span className="archive-panel__count">
                {String(JOURNAL_ENTRIES.length).padStart(2, '0')} entries
              </span>
            </div>

            <div className="archive-list">
              {JOURNAL_ENTRIES.map((entry, idx) => {
                const yearPlace = entry.location
                  ? `${entry.year}, ${entry.location.split(',')[0]}`
                  : entry.year;
                return (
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
                    <span className="archive-row__num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="archive-row__main">
                      <span className="archive-row__title">{entry.title}</span>
                      <span className="archive-row__sub">{entry.subtitle}</span>
                    </div>
                    <div className="archive-row__meta">
                      <span className="archive-row__year">{yearPlace}</span>
                      <span className="archive-row__arrow" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ABOUT ME COUNTERPART (MOCKUP LAYOUT: BIG NAILONG LEFT, HEADLINE + VIDEOS RIGHT) */}
          <div
            className="about-panel"
            aria-label="About Archie Junio and drawing timelapses"
          >
            <div className="about-panel__top">
              <div className="about-nailong" aria-hidden="true">
                <img src={nailongImg} alt="" draggable={false} />
              </div>

              <div className="about-panel__right">
                <div className="about-panel__intro">
                  <p className="about-panel__eyebrow">About</p>
                  <h2 className="about-panel__headline">
                    Code, robots, and pencil drawings — mostly things I wanted
                    to see exist
                  </h2>
                </div>

                <div
                  className="about-corner-videos"
                  aria-label="Ambient drawing process timelapses"
                >
                  <div className="corner-video-frame">
                    <video
                      src="/timelapse/timelapse-1.mp4"
                      autoPlay={!prefersReducedMotion}
                      muted
                      loop={!prefersReducedMotion}
                      playsInline
                      disablePictureInPicture
                      controlsList="nodownload nofullscreen noremoteplayback"
                      preload="metadata"
                    />
                  </div>
                  <div className="corner-video-frame">
                    <video
                      src="/timelapse/timelapse-2.mp4"
                      autoPlay={!prefersReducedMotion}
                      muted
                      loop={!prefersReducedMotion}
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
                <h3>Background</h3>
                <p>
                  I’m Archie Junio, a Computer Science student at the University
                  of the Philippines Baguio, supported by the DOST-SEI Merit and
                  Aboitiz Future Leaders scholarships.
                </p>
              </div>

              <div className="about-card__col">
                <h3>What I work on</h3>
                <p>
                  Most of my time goes into robotics, competitive programming,
                  and software in OCaml and Python, with pencil portraits on the
                  desk whenever I want a slower pace.
                </p>
              </div>

              <div className="about-card__col">
                <h3>Outside of work</h3>
                <p>
                  Between contests, builds, and late-night sketches, I play
                  MOBAs and FPS games and go for runs to clear my head.
                </p>
              </div>

              <div className="about-card__col">
                <h3>Contact</h3>
                <p>
                  Always happy to talk about code, games, or something you’re
                  building. Reach me on{' '}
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
                  , or by{' '}
                  <a href={`mailto:${PROFILE.email}`} onClick={guardDragClick}>
                    email
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="finale-hand-stage">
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

            <button
              ref={backToStartRef}
              type="button"
              className="back-to-start-btn"
              data-node-id="13:92"
              onClick={handleBackToStart}
            >
              {isVertical ? '↑ Back to the start' : '← Back to the start'}
            </button>
          </div>
        </section>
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

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressFillRef} className="scroll-progress-fill" />
      </div>
    </main>
  );
}
