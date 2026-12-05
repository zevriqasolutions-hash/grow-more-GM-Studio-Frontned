import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import NavbarLogo from './components/NavbarLogo';
import OverlayMenu from './components/OverlayMenu';
import HomePage from './pages/HomePage';
import FilmsPage from './pages/FilmsPage';
import FilmDetailPage from './pages/FilmDetailPage';
import ManifestoPage from './pages/ManifestoPage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import ServicesPage from './pages/ServicesPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';

const ROUTE_META = [
  { path: '/', title: 'Home • Grow More', bodyClass: 'homepage bgColor-dark' },
  { path: '/films', title: 'Films • Grow More', bodyClass: 'films bgColor-dark' },
  { path: '/about', title: 'About • Grow More', bodyClass: 'about bgColor-wisteria' },
  { path: '/the-mentals', title: 'The Mentals • Grow More', bodyClass: 'the-mentals bgColor-dark' },
  { path: '/services', title: 'Services • Grow More', bodyClass: 'services bgColor-ivory' },
  { path: '/careers', title: 'Careers • Grow More', bodyClass: 'careers bgColor-dark' },
  { path: '/contact', title: 'Contact • Grow More', bodyClass: 'contacts bgColor-dark' },
  { path: '/manifesto', title: 'A New Era • Grow More', bodyClass: 'post-single bgColor-dark' },
];

export default function App() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef(null);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true });
    lenisRef.current = lenis;
    window.history.scrollRestoration = 'manual';

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (firstRenderRef.current) {
      document.body.setAttribute('data-visited', 'false');
      firstRenderRef.current = false;
    } else {
      document.body.setAttribute('data-visited', 'true');
    }

    const match = ROUTE_META.find((r) => r.path === location.pathname);
    if (match) {
      document.title = match.title;
      document.body.className = match.bodyClass;
    } else if (location.pathname.startsWith('/films/')) {
      document.title = 'Film • Grow More';
      document.body.className = 'film-single bgColor-dark';
    } else {
      document.title = 'Grow More';
      document.body.className = 'bgColor-dark';
    }

    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (menuOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [menuOpen]);

  const handleCloseMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const handleToggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  return (
    <>
      <OverlayMenu
        isOpen={menuOpen}
        onToggle={handleToggleMenu}
        onClose={handleCloseMenu}
      />
      <NavbarLogo />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/films" element={<FilmsPage />} />
        <Route path="/films/:slug" element={<FilmDetailPage />} />
        <Route path="/manifesto" element={<ManifestoPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/the-mentals" element={<TeamPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
