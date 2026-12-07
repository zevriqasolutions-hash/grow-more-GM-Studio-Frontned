import { isActiveUrl, parseContactList, SITE_INFO } from '../data/siteData';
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
  const emails = parseContactList(SITE_INFO.email);
  const primaryEmail = emails[0];

  const activeSocials = SOCIAL_ITEMS.filter((item) =>
    isActiveUrl(SITE_INFO[item.key])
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
            href={SITE_INFO[key]}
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
