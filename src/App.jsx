import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Toaster } from 'sonner';
import { fetchPublicSiteData } from './store/slices/publicCatalogSlice';
import NavbarLogo from './components/NavbarLogo';
import OverlayMenu from './components/OverlayMenu';
import HomePage from './pages/HomePage';
import FilmsPage from './pages/FilmsPage';
import FilmDetailPage from './pages/FilmDetailPage';
import ManifestoPage from './pages/ManifestoPage';
import AboutPage from './pages/AboutPage';
// Team page hidden
// import TeamPage from './pages/TeamPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import DisciplinePage from './pages/DisciplinePage';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminSubcategoriesPage from './pages/admin/AdminSubcategoriesPage';
import AdminCategoryDataPage from './pages/admin/AdminCategoryDataPage';
import AdminWebsiteCmsPage from './pages/admin/AdminWebsiteCmsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSecurityPage from './pages/admin/AdminSecurityPage';
import { DISCIPLINE_PAGES } from './data/siteData';

const ROUTE_META = [
  { path: '/', title: 'Home • Grow More', bodyClass: 'homepage bgColor-dark' },
  { path: '/films', title: 'Films • Grow More', bodyClass: 'films bgColor-dark' },
  { path: '/video-production', title: 'Video Production • Grow More', bodyClass: 'films bgColor-dark' },
  { path: '/about', title: 'About Us • Grow More', bodyClass: 'about bgColor-wisteria' },
  { path: '/photography', title: 'Photography • Grow More', bodyClass: 'photography bgColor-ivory' },
  { path: '/3d-animation-ai', title: '3D Animation & Ai Contents • Grow More', bodyClass: 'animation-ai bgColor-dark' },
  { path: '/social-media', title: 'Social Media Contents • Grow More', bodyClass: 'social-media bgColor-wisteria' },
  { path: '/virtual-reality', title: 'Virtual Reality • Grow More', bodyClass: 'virtual-reality bgColor-dark' },
  { path: '/services', title: 'Services • Grow More', bodyClass: 'services bgColor-ivory' },
  { path: '/contact', title: 'Contact Us • Grow More', bodyClass: 'contacts bgColor-dark' },
  { path: '/manifesto', title: 'A New Era • Grow More', bodyClass: 'post-single bgColor-dark' },
];

export default function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const { loaded: siteLoaded, loading: siteLoading } = useSelector(
    (state) => state.publicCatalog.site
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef(null);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (!isAdminRoute && !siteLoaded && !siteLoading) {
      dispatch(fetchPublicSiteData());
    }
  }, [dispatch, isAdminRoute, siteLoaded, siteLoading]);

  useEffect(() => {
    if (isAdminRoute) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return undefined;
    }

    const lenis = new Lenis({ autoRaf: true });
    lenisRef.current = lenis;
    window.history.scrollRestoration = 'manual';

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) {
      document.title = 'Admin Portal • Grow More';
      document.body.className = 'bgColor-dark';
      window.scrollTo(0, 0);
      return;
    }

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
  }, [location.pathname, isAdminRoute]);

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
      {isAdminRoute && <Toaster position="top-right" richColors theme="dark" closeButton />}
      {!isAdminRoute && (
        <>
          <OverlayMenu
            isOpen={menuOpen}
            onToggle={handleToggleMenu}
            onClose={handleCloseMenu}
          />
          <NavbarLogo />
        </>
      )}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/films" element={<FilmsPage title="Films" categorySlug="films-video-production" />} />
        <Route
          path="/video-production"
          element={<FilmsPage title="Video Production" categorySlug="films-video-production" />}
        />
        <Route path="/films/:slug" element={<FilmDetailPage />} />
        <Route path="/manifesto" element={<ManifestoPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/photography"
          element={<DisciplinePage data={DISCIPLINE_PAGES.photography} categorySlug="photography" />}
        />
        <Route
          path="/3d-animation-ai"
          element={<DisciplinePage data={DISCIPLINE_PAGES.animationAi} categorySlug="3d-animation-ai" />}
        />
        <Route
          path="/social-media"
          element={<DisciplinePage data={DISCIPLINE_PAGES.socialMedia} categorySlug="social-media" />}
        />
        <Route
          path="/virtual-reality"
          element={<DisciplinePage data={DISCIPLINE_PAGES.virtualReality} categorySlug="virtual-reality" />}
        />
        <Route path="/categories/:slug" element={<FilmsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Admin Portal & Website CMS */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="subcategories" element={<AdminSubcategoriesPage />} />
            <Route path="content" element={<AdminCategoryDataPage />} />
            <Route path="cms" element={<AdminWebsiteCmsPage />} />
            <Route path="security" element={<AdminSecurityPage />} />
            <Route element={<ProtectedAdminRoute allowedRoles={['super_admin', 'admin']} />}>
              <Route path="users" element={<AdminUsersPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
