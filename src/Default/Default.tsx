import './Default.css'

import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { useScrollToTop } from '../hooks/useScrollToTop'

// components
import SayHallo from '../components/SayHallo/SayHallo';
import Navbar from '../components/NavBar/Navbar';
import Home from '../pages/Home/Home';
import NotFound from '../pages/NotFound/NotFound';
import Footer from '../components/Footer/Footer';
import Arrest from '../pages/Arrest/Arrest';
import Checkpost from '../pages/Checkpost/Checkpost';
import Contact from '../components/Contact/Contact';
import ScrollToTopButton from '../components/ScrollToTop/ScrollToTop';
import Space from '../components/Space/Space';
import Vocabulary from '../pages/Vocabulary/Vocabulary';
import ArabicAlphabetTable from '../pages/ArabicAlphabetTable/ArabicAlphabetTable';
import Suspect from '../pages/Suspect/Suspect';
import CombatInterrogation from '../pages/CombatInterrogation/CombatInterrogation';
import DevPage from '../pages/DevPage/DevPage';

const INTRO_SEEN_KEY = 'introSeen';
const INTRO_DURATION_MS = 3500;

export default function Default() {

  // Show the intro screen only once per browser session (not on every reload or deep link)
  const [loading, setLoading] = useState(() => sessionStorage.getItem(INTRO_SEEN_KEY) !== '1');

  // Use the custom hook for scroll to top
  useScrollToTop();

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      setLoading(false);
    }, INTRO_DURATION_MS);

    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div className='Default'>
      {loading ? (
        <div className="loader">
          <SayHallo />
        </div>
      ) : (
          <>
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/suspect" element={<Suspect />} />
              <Route path="/arrest" element={<Arrest />} />
              <Route path="/checkpost" element={<Checkpost />} />
              <Route path="/vocabulary" element={<Vocabulary />} />
              <Route path="/arabic-alphabet" element={<ArabicAlphabetTable />} />
              <Route path="/combat-interrogation" element={<CombatInterrogation />} />
              <Route path="/DevPage" element={<DevPage />} />
              <Route path="/contact" element={<Contact />} />

            <Route path="*" element={<NotFound />} />
            </Routes>
            <ScrollToTopButton />
            <Footer />
            <Space />
          </>
        )}
    </div>
  )
}