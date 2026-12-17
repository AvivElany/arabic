
import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useScrollToTop } from '../hooks/useScrollToTop'

// components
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
import FieldRoutine from '../pages/FieldRoutine/FieldRoutine';
import Dialect from '../pages/Dialect/Dialect';
import Pronunciation from '../pages/Pronunciation/Pronunciation';
import Etiquette from '../pages/Etiquette/Etiquette';
import { fieldRoutines } from '../data/fieldRoutines';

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
  ...Object.fromEntries(Object.values(fieldRoutines).map(r => [r.to, r.name])),
  '/pronunciation': 'מדריך הגייה',
  '/etiquette': 'התנהגות מכבדת',
  '/dialect': 'ניבים ולהגים',
  '/DevPage': 'אודות',
  '/contact': 'צור קשר',
  '/accessibility': 'הצהרת נגישות',
  '/privacy': 'מדיניות פרטיות',
};

export default function Default() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRoute = useRef(true);

  // Use the custom hook for scroll to top
  useScrollToTop();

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
          <Route path="/mapping" element={<FieldRoutine id="mapping" />} />
          <Route path="/traffic" element={<FieldRoutine id="traffic" />} />
          <Route path="/curfew" element={<FieldRoutine id="curfew" />} />
          <Route path="/medical" element={<FieldRoutine id="medical" />} />
          <Route path="/pronunciation" element={<Pronunciation />} />
          <Route path="/etiquette" element={<Etiquette />} />
          <Route path="/dialect" element={<Dialect />} />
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
