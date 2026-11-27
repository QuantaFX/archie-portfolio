import { useCallback, useEffect, useRef, useState } from 'react';
import { HorizontalJournal } from './components/HorizontalJournal';
import { JaneStreetPage } from './components/JaneStreetPage';
import { EntryDetailPage } from './components/EntryDetailPage';
import { ResumeTab } from './components/ResumeTab';
import { JOURNAL_ENTRIES } from './data/journalData';

type Route =
  | { kind: 'journal' }
  | { kind: 'jane-street' }
  | { kind: 'entry'; slug: string };

function getRouteFromHash(): Route {
  const hash = window.location.hash;
  if (hash === '#/jane-street') {
    return { kind: 'jane-street' };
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

  const openJaneStreet = useCallback(() => {
    window.location.hash = '#/jane-street';
    setRoute({ kind: 'jane-street' });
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

  return (
    <>
      <ResumeTab onDownload={handleResumeDownload} />

      {route.kind === 'journal' && (
        <HorizontalJournal
          initialProgress={savedProgressRef.current}
          onProgressChange={handleProgressChange}
          onOpenJaneStreet={openJaneStreet}
          onOpenEntry={openEntry}
        />
      )}

      {route.kind === 'jane-street' && (
        <JaneStreetPage onBack={backToJournal} />
      )}

      {route.kind === 'entry' && activeEntry && (
        <EntryDetailPage entry={activeEntry} onBack={backToJournal} />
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
