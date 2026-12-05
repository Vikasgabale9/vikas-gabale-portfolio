import { useEffect, useState } from 'react';
import { getConsent, clearConsent, notifyConsentChanged } from './lib/consent.js';
import { trackPage } from './lib/analytics.js';
import { ConsentBanner } from './components/ConsentBanner.jsx';
import AdminApp from './components/admin/AdminApp.jsx';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Freelance } from './components/Freelance';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSolving } from './components/ProblemSolving';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import './styles.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('vg-theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch { return 'light'; }
  });
  const [consent, setConsent] = useState(getConsent);
  const isAdmin = window.location.pathname === '/admin' || window.location.pathname.startsWith('/admin/');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#EFF3F8' : '#0E161F');
    try { localStorage.setItem('vg-theme', theme); } catch { /* storage can be disabled */ }
  }, [theme]);

  useEffect(() => {
    if (isAdmin) return undefined;
    const handleNavigation = () => trackPage(location.pathname);
    const handleConsentChange = () => {
      const choice = getConsent();
      setConsent(choice);
      if (choice === 'accepted') trackPage(location.pathname);
    };
    trackPage(location.pathname);
    window.addEventListener('popstate', handleNavigation);
    window.addEventListener('vg-consent-change', handleConsentChange);
    return () => {
      window.removeEventListener('popstate', handleNavigation);
      window.removeEventListener('vg-consent-change', handleConsentChange);
    };
  }, [isAdmin]);

  const openPrivacySettings = () => {
    clearConsent();
    notifyConsentChanged();
  };
  const toggleTheme = () => setTheme(value => value === 'light' ? 'dark' : 'light');

  if (isAdmin) return <AdminApp />;
  return <MotionConfig reducedMotion="user">
    <div className="app" data-theme={theme}>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main><Hero /><About /><Skills /><ProblemSolving /><Projects /><Freelance /><Contact /></main>
      <Footer />
      <ConsentBanner />
      <button type="button" className="privacy-settings-inline" onClick={openPrivacySettings} aria-label="Change analytics consent">
        {consent === 'unset' ? 'Privacy choices' : 'Change privacy choices'}
      </button>
    </div>
  </MotionConfig>;
}
