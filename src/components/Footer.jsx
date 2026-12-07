import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/siteData';
import { BrandMarkSvg } from './Icons';
import SocialLinks from './SocialLinks';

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
        <SocialLinks />
      </div>
    </footer>
  );
}
