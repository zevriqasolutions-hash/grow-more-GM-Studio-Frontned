import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/siteData';
import { BrandMarkSvg } from './Icons';
import SocialLinks from './SocialLinks';

export default function OverlayMenu({ isOpen, onToggle, onClose }) {
  const location = useLocation();

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  return (
    <>
      <div className="navbar-controls">
        <div className="navbar-controls-inner container-pb">
          <div className="hamburger-wrapper">
            <button
              type="button"
              className={`hamburger ${isOpen ? 'is-active' : ''}`}
              id="hamburger-1"
              aria-label="Menu"
              aria-expanded={isOpen}
              onClick={onToggle}
            >
              <span className="line" />
              <span className="line" />
              <span className="line" />
            </button>
          </div>
        </div>
      </div>

      <div className={`overlay-menu ${isOpen ? 'active' : ''}`} aria-hidden={!isOpen}>
        <div className="overlay-menu-inner container-pb">
          <div>
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="overlay-nav-link forced-condensed"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="overlay-bottom-row">
            <Link to="/" onClick={onClose} aria-label="Go to homepage">
              <BrandMarkSvg className="overlay-brain-svg" />
            </Link>

            <SocialLinks className="social-icons-list" />
          </div>
        </div>
      </div>
    </>
  );
}
