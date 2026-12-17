import './Default.css'

import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useScrollToTop } from '../hooks/useScrollToTop'
import { usePreferences } from '../preferences/PreferencesContext'

// components
import SayHallo from '../components/SayHallo/SayHallo';
import Navbar from '../components/NavBar/Navbar';
import Footer from '../components/Footer/Footer';
import Contact from '../components/Contact/Contact';
import ScrollToTopButton from '../components/ScrollToTop/ScrollToTop';
import Space from '../components/Space/Space';

// pages
import Home from '../pages/Home/Home';
import NotFound from '../pages/NotFound/NotFound';
import Arrest from '../pages/Arrest/Arrest';
import Checkpost from '../pages/Checkpost/Checkpost';
import Vocabulary from '../pages/Vocabulary/Vocabulary';
import ArabicAlphabetTable from '../pages/ArabicAlphabetTable/ArabicAlphabetTable';
import Suspect from '../pages/Suspect/Suspect';
import CombatInterrogation from '../pages/CombatInterrogation/CombatInterrogation';
import DevPage from '../pages/DevPage/DevPage';
import AccessibilityStatement from '../pages/AccessibilityStatement/AccessibilityStatement';
import PrivacyPolicy from '../pages/PrivacyPolicy/PrivacyPolicy';
import Routines from '../pages/Routines/Routines';

const INTRO_SEEN_KEY = 'introSeen';
const INTRO_DURATION_MS = 3500;
const SITE_TITLE = 'פק"ל ערבית ללוחמים';

// Each page gets its own <title> (WCAG 2.4.2)
const PAGE_TITLES: Record<string, string> = {
  '/': 'עמוד הבית',
  '/routines': 'פק"לים',
  '/suspect': 'נוהל מעצר חשוד',
  '/arrest': 'מעצר מבוקש',
  '/checkpost': "צ'קפוסט",
  '/vocabulary': 'אוצר מילים',
  '/arabic-alphabet': 'אלפבית ערבי',
  '/combat-interrogation': 'תשאול קרבי',
  '/DevPage': 'אודות',
  '/contact': 'צור קשר',
  '/accessibility': 'הצהרת נגישות',
  '/privacy': 'מדיניות פרטיות',
};

function readIntroSeen() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // storage blocked: the intro will simply show again next visit
  }
}

export default function Default() {
  const location = useLocation();
  const { reduceMotion } = usePreferences();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRoute = useRef(true);

  // Show the intro screen only once per browser session, and never when motion is reduced
  const [loading, setLoading] = useState(() => !readIntroSeen());
  const showIntro = loading && !reduceMotion;

  // Use the custom hook for scroll to top
  useScrollToTop();

  const finishIntro = () => {
    markIntroSeen();
    setLoading(false);
  };

  useEffect(() => {
    if (!showIntro) return;
    const timer = setTimeout(() => {
      markIntroSeen();
      setLoading(false);
    }, INTRO_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showIntro]);

  // Page title + move keyboard / screen-reader focus to the new page's content
  useEffect(() => {
    const page = PAGE_TITLES[location.pathname] ?? 'עמוד לא נמצא';
    document.title = `${page} | ${SITE_TITLE}`;

    if (isFirstRoute.current) {
      isFirstRoute.current = false;
      return;
    }
    if (!location.hash) mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);

  if (showIntro) {
    return (
      <div className='Default'>
        <div className="loader" role="status" aria-label="טוען את האתר">
          <SayHallo />
          <button type="button" className="intro-skip" onClick={finishIntro}>
            דלג לאתר
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='Default'>
      <a href="#main-content" className="skip-link">דלג לתוכן הראשי</a>

      <Navbar />

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/routines" element={<Routines />} />
          <Route path="/suspect" element={<Suspect />} />
          <Route path="/arrest" element={<Arrest />} />
          <Route path="/checkpost" element={<Checkpost />} />
          <Route path="/vocabulary" element={<Vocabulary />} />
          <Route path="/arabic-alphabet" element={<ArabicAlphabetTable />} />
          <Route path="/combat-interrogation" element={<CombatInterrogation />} />
          <Route path="/DevPage" element={<DevPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/accessibility" element={<AccessibilityStatement />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <ScrollToTopButton />
      <Footer />
      <Space />
    </div>
  )
}
