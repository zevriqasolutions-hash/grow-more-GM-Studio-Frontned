import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { resolveSiteInfo } from '../utils/publicSiteHelpers';

export default function NavbarLogo() {
  const location = useLocation();
  const siteInfoState = useSelector((state) => state.publicCatalog.site.siteInfo);
  const brandName = resolveSiteInfo(siteInfoState).brandName;
  const isHome = location.pathname === '/';
  const logoRef = useRef(null);
  const baseWidthRef = useRef(null);

  useEffect(() => {
    const el = logoRef.current;
    if (!el) return;

    if (!isHome) {
      el.style.width = '';
      return;
    }

    const computeInitialWidth = () => {
      const vw = window.innerWidth;
      baseWidthRef.current = vw >= 768 ? Math.min(1200, vw) : Math.min(300, vw);
      updateWidth();
    };

    const updateWidth = () => {
      if (!el || baseWidthRef.current == null) return;
      const scrollPos = window.scrollY;
      const progress = Math.min(scrollPos / 300, 1);
      const nextWidth = baseWidthRef.current * (1 - progress);
      el.style.width = `${nextWidth}px`;
    };

    computeInitialWidth();
    window.addEventListener('scroll', updateWidth, { passive: true });
    window.addEventListener('resize', computeInitialWidth);

    return () => {
      window.removeEventListener('scroll', updateWidth);
      window.removeEventListener('resize', computeInitialWidth);
    };
  }, [isHome]);

  return (
    <Link to="/" id="navbar-logo" ref={logoRef} className="logo container-pb" aria-label={`${brandName} Home`}>
      <div className="logo-animation-wrapper">
        <svg
          className={`brand-wordmark-svg ${isHome ? 'brand-wordmark-svg--animate' : ''}`}
          viewBox="0 0 640 140"
          role="img"
          aria-label={brandName}
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            x="320"
            y="102"
            textAnchor="middle"
            className="brand-wordmark-text"
          >
            {brandName}
          </text>
        </svg>
      </div>
    </Link>
  );
}
