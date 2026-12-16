import { useCallback, useEffect, useRef, useState } from 'react';
import './styles/subpage.css';
import { HorizontalJournal } from './components/HorizontalJournal';
import { UpsolvePage } from './components/UpsolvePage';
import { JaneStreetPage } from './components/JaneStreetPage';
import { DostBicolPage } from './components/DostBicolPage';
import { MakeXPage } from './components/MakeXPage';
import { ScienceWithoutBordersPage } from './components/ScienceWithoutBordersPage';
import { EntryDetailPage } from './components/EntryDetailPage';
import { ResumeTab } from './components/ResumeTab';
import { BrandMark } from './components/BrandMark';
import { SiteFooter } from './components/SiteFooter';
import { JOURNAL_ENTRIES } from './data/journalData';

export type ExhibitRoute =
  | 'upsolve'
  | 'jane-street'
  | 'dost-bicol'
  | 'makex'
  | 'science-without-borders';

type Route =
  | { kind: 'journal' }
  | { kind: ExhibitRoute }
  | { kind: 'entry'; slug: string };

function getRouteFromHash(): Route {
  const hash = window.location.hash;
  if (hash === '#/upsolve') return { kind: 'upsolve' };
  if (hash === '#/jane-street') return { kind: 'jane-street' };
  if (hash === '#/dost-bicol') return { kind: 'dost-bicol' };
  if (hash === '#/makex') return { kind: 'makex' };
  if (hash === '#/science-without-borders') {
    return { kind: 'science-without-borders' };
  }
  if (hash.startsWith('#/work/')) {
    const slug = hash.slice('#/work/'.length);
    if (JOURNAL_ENTRIES.some((item) => item.slug === slug)) {
      return { kind: 'entry', slug };
    }
  }
  return { kind: 'journal' };
}

export function App() {
  const [route, setRoute] = useState<Route>(getRouteFromHash);
  const [pastHero, setPastHero] = useState(false);
  const [scrollHomeNonce, setScrollHomeNonce] = useState(0);
  const [toastVisible, setToastVisible] = useState(false);
  const savedProgressRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openExhibit = useCallback((target: ExhibitRoute) => {
    window.location.hash = `#/${target}`;
    setRoute({ kind: target });
  }, []);

  const openEntry = useCallback((slug: string) => {
    window.location.hash = `#/work/${slug}`;
    setRoute({ kind: 'entry', slug });
  }, []);

  const backToJournal = useCallback(() => {
    if (window.location.hash) {
      window.location.hash = '';
    }
    setRoute({ kind: 'journal' });
  }, []);

  const handleBrandClick = useCallback(() => {
    if (route.kind !== 'journal') {
      savedProgressRef.current = 0;
      setPastHero(false);
      if (window.location.hash) {
        window.location.hash = '';
      }
      setRoute({ kind: 'journal' });
    } else {
      setScrollHomeNonce((n) => n + 1);
    }
  }, [route.kind]);

  const handleProgressChange = useCallback((progress: number) => {
    savedProgressRef.current = progress;
  }, []);

  const handleResumeDownload = useCallback(() => {
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2800);
  }, []);

  const activeEntry =
    route.kind === 'entry'
      ? JOURNAL_ENTRIES.find((item) => item.slug === route.slug)
      : undefined;

  const isSubpage = route.kind !== 'journal';

  return (
    <>
      <BrandMark
        visible={isSubpage || pastHero}
        onClick={handleBrandClick}
      />

      <ResumeTab onDownload={handleResumeDownload} />

      {route.kind === 'journal' && (
        <HorizontalJournal
          initialProgress={savedProgressRef.current}
          scrollHomeNonce={scrollHomeNonce}
          onProgressChange={handleProgressChange}
          onPastHeroChange={setPastHero}
          onOpenExhibit={openExhibit}
          onOpenEntry={openEntry}
        />
      )}

      {route.kind === 'upsolve' && <UpsolvePage onBack={backToJournal} />}

      {route.kind === 'jane-street' && (
        <JaneStreetPage onBack={backToJournal} />
      )}

      {route.kind === 'dost-bicol' && <DostBicolPage onBack={backToJournal} />}

      {route.kind === 'makex' && <MakeXPage onBack={backToJournal} />}

      {route.kind === 'science-without-borders' && (
        <ScienceWithoutBordersPage onBack={backToJournal} />
      )}

      {route.kind === 'entry' && activeEntry && (
        <EntryDetailPage entry={activeEntry} onBack={backToJournal} />
      )}

      {isSubpage && (
        <SiteFooter
          activeRoute={route.kind}
          onGoHome={backToJournal}
          onOpenExhibit={openExhibit}
        />
      )}

      {toastVisible && (
        <div className="resume-toast" role="status" aria-live="polite">
          Downloading Archie_Junio_Resume.pdf
        </div>
      )}
    </>
  );
}

export default App;
