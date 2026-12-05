import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS, SITE_INFO } from '../data/siteData';
import { BrandMarkSvg, InstagramSvg, MailSvg, VimeoSvg } from './Icons';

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

            <ul className="social-icons-list">
              <li>
                <a
                  aria-label="Send us an email"
                  className="social-icon-link"
                  href={`mailto:${SITE_INFO.email}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MailSvg />
                </a>
              </li>
              <li>
                <a
                  aria-label="Instagram"
                  className="social-icon-link"
                  href={SITE_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <InstagramSvg />
                </a>
              </li>
              <li>
                <a
                  aria-label="Vimeo"
                  className="social-icon-link"
                  href={SITE_INFO.vimeo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <VimeoSvg />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
