import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/siteData';
import { BrandMarkSvg, InstagramSvg, MailSvg, VimeoSvg } from './Icons';

export default function Footer({ darkText = false }) {
  return (
    <footer className={`site-footer container-pb ${darkText ? 'text-black' : ''}`}>
      <div className="footer-brain">
        <Link to="/" className="footer-brain-link" aria-label="Grow More Home">
          <BrandMarkSvg className="overlay-brain-svg" />
        </Link>
      </div>

      <div className="footer-copyright">
        <span className="forced-condensed" style={{ display: 'block', margin: 'auto 0' }}>
          {SITE_INFO.copyright}
        </span>
      </div>

      <div className="footer-socials">
        <ul>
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
              aria-label="Instagram, external website"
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
              aria-label="Vimeo, external website"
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
    </footer>
  );
}
