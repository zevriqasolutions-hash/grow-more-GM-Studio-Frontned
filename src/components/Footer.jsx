import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { resolveSiteInfo } from '../utils/publicSiteHelpers';
import { BrandMarkSvg } from './Icons';
import SocialLinks from './SocialLinks';

export default function Footer({ darkText = false }) {
  const siteInfoState = useSelector((state) => state.publicCatalog.site.siteInfo);
  const siteInfo = resolveSiteInfo(siteInfoState);

  return (
    <footer className={`site-footer container-pb ${darkText ? 'text-black' : ''}`}>
      <div className="footer-brain">
        <Link to="/" className="footer-brain-link" aria-label={`${siteInfo.brandName} Home`}>
          <BrandMarkSvg className="overlay-brain-svg" />
        </Link>
      </div>

      <div className="footer-copyright">
        <span className="forced-condensed" style={{ display: 'block', margin: 'auto 0' }}>
          {siteInfo.copyright}
        </span>
      </div>

      <div className="footer-socials">
        <SocialLinks />
      </div>
    </footer>
  );
}
