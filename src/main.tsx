import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ResearchCenterPage } from './pages/ResearchCenterPage.tsx';
import './index.css';

function isResearchCenterRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('page') === 'research-center') return true;
  const hash = window.location.hash.toLowerCase();
  return hash === '#/research-center' || hash === '#research-center';
}

function Root() {
  const [showProposal, setShowProposal] = useState<boolean>(isResearchCenterRoute);

  useEffect(() => {
    const syncRoute = () => setShowProposal(isResearchCenterRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  return showProposal ? <ResearchCenterPage /> : <App />;
}

createRoot(document.getElementById('root')!).render(<Root />);
