import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ThinkTankBrochurePage } from './pages/ThinkTankBrochurePage.tsx';
import { ResearchCenterPage } from './pages/ResearchCenterPage.tsx';
import { StrategicCalendarPage } from './pages/StrategicCalendarPage.tsx';
import './index.css';

type ActiveRoute = 'brochure' | 'yalda' | 'calendar' | 'research-center';

function resolveRoute(): ActiveRoute {
  if (typeof window === 'undefined') return 'brochure';
  const params = new URLSearchParams(window.location.search);
  const page = params.get('page');
  const hash = window.location.hash.toLowerCase();

  if (
    page === 'research-center' ||
    hash === '#/research-center' ||
    hash === '#research-center'
  ) {
    return 'research-center';
  }
  if (page === 'yalda' || hash === '#/yalda' || hash === '#yalda') {
    return 'yalda';
  }
  if (page === 'calendar' || hash === '#/calendar' || hash === '#calendar') {
    return 'calendar';
  }
  return 'brochure';
}

function Root() {
  const [route, setRoute] = useState<ActiveRoute>(resolveRoute);

  useEffect(() => {
    const syncRoute = () => setRoute(resolveRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  if (route === 'research-center') return <ResearchCenterPage />;
  if (route === 'calendar') return <StrategicCalendarPage />;
  if (route === 'yalda') return <App />;
  return <ThinkTankBrochurePage />;
}

createRoot(document.getElementById('root')!).render(<Root />);
