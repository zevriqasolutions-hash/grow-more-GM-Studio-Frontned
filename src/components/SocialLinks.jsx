import { useSelector } from 'react-redux';
import { isActiveUrl } from '../data/siteData';
import { resolveSiteInfo } from '../utils/publicSiteHelpers';
import {
  FacebookSvg,
  InstagramSvg,
  LinkedInSvg,
  MailSvg,
  VimeoSvg,
  XSvg,
} from './Icons';

const SOCIAL_ITEMS = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramSvg },
  { key: 'facebook', label: 'Facebook', Icon: FacebookSvg },
  { key: 'x', label: 'X (Twitter)', Icon: XSvg },
  { key: 'linkedIn', label: 'LinkedIn', Icon: LinkedInSvg },
  { key: 'vimeo', label: 'Vimeo', Icon: VimeoSvg },
];

export default function SocialLinks({ className = '' }) {
  const siteInfoState = useSelector((state) => state.publicCatalog.site.siteInfo);
  const siteInfo = resolveSiteInfo(siteInfoState);
  const primaryEmail = siteInfo.emails[0];

  const activeSocials = SOCIAL_ITEMS.filter((item) =>
    isActiveUrl(siteInfo.socialLinks[item.key])
  );

  return (
    <ul className={className}>
      {primaryEmail && (
        <li>
          <a
            aria-label="Send us an email"
            className="social-icon-link"
            href={`mailto:${primaryEmail}`}
            target="_blank"
            rel="noreferrer"
          >
            <MailSvg />
          </a>
        </li>
      )}
      {activeSocials.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            aria-label={label}
            className="social-icon-link"
            href={siteInfo.socialLinks[key]}
            target="_blank"
            rel="noreferrer"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
