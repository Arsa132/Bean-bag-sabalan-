import { useEffect, useState } from 'react';
import { AurelProvider, useAurel } from './store';
import { ToastHost } from './components/ui';
import { useViewportHeight } from './lib/hooks';
import Welcome from './screens/Welcome';
import Flow from './screens/Flow';
import Success from './screens/Success';

function Root() {
  const { state, resetDraft, startFlow, startSignIn, startEditHome } = useAurel();
  const { draft } = state;

  useViewportHeight();

  // Resume only real progress — a draft that never left the first step belongs on the welcome.
  const [view, setView] = useState(() =>
    draft && draft.mode !== 'edit' && draft.step > 1 ? 'flow' : 'welcome',
  );
  const [result, setResult] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
  }, [state.lang]);

  useEffect(() => {
    // An edit-in-place draft has no confirmed order behind it after a reload.
    if (draft?.mode === 'edit') {
      resetDraft();
      setView('welcome');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = () => {
    startFlow();
    setEditMode(false);
    setView('flow');
  };

  const signIn = () => {
    startSignIn();
    setEditMode(false);
    setView('flow');
  };

  const closeFlow = () => {
    if (editMode) {
      setEditMode(false);
      setView('success');
      return;
    }
    setView('welcome');
  };

  const complete = (next) => {
    setResult(next);
    setEditMode(false);
    setView('success');
  };

  const setupHome = () => {
    if (!result) return;
    startEditHome(result.user);
    setEditMode(true);
    setView('flow');
  };

  const backHome = () => {
    setView('welcome');
    setEditMode(false);
  };

  return (
    <div className="aurel-root">
      <div className="aurel-frame">
        {view === 'flow' && draft ? (
          <Flow
            onClose={closeFlow}
            onComplete={complete}
            onSignedIn={complete}
            editMode={editMode}
            existingOrder={result}
          />
        ) : view === 'success' && result ? (
          <Success result={result} onSetupHome={setupHome} onBackHome={backHome} />
        ) : (
          <Welcome onStart={start} onSignIn={signIn} />
        )}
      </div>
      <span className="aurel-grain" aria-hidden="true" />
      <ToastHost />
    </div>
  );
}

export default function AurelApp() {
  return (
    <AurelProvider>
      <Root />
    </AurelProvider>
  );
}
