import { parseContactList, SITE_INFO } from '../data/siteData';

/**
 * Normalizes site_info setting from backend CMS API with local defaults.
 */
export function resolveSiteInfo(backendSiteInfo) {
  const src = backendSiteInfo || {};
  const social = src.socialLinks || {};

  const emails = Array.isArray(src.emails)
    ? src.emails.filter(Boolean)
    : parseContactList(src.email || SITE_INFO.email);

  const phones = Array.isArray(src.phones)
    ? src.phones.filter(Boolean)
    : parseContactList(src.phone || SITE_INFO.phone);

  const offices =
    Array.isArray(src.offices) && src.offices.length > 0
      ? src.offices
      : SITE_INFO.offices;

  return {
    brandName: src.brandName || SITE_INFO.brandName,
    copyright: src.copyright || SITE_INFO.copyright,
    emails,
    phones,
    socialLinks: {
      instagram: social.instagram ?? SITE_INFO.instagram,
      facebook: social.facebook ?? SITE_INFO.facebook,
      x: social.x ?? SITE_INFO.x,
      linkedIn: social.linkedIn ?? SITE_INFO.linkedIn,
      vimeo: social.vimeo ?? SITE_INFO.vimeo,
      typeformUrl: social.typeformUrl ?? SITE_INFO.typeformUrl,
    },
    offices,
  };
}

/**
 * Normalizes CMS paragraphs supporting strings or { text, bold } objects.
 */
export function normalizeParagraphs(items, fallback = []) {
  const list = Array.isArray(items) && items.length > 0 ? items : fallback;
  return list
    .map((entry) => {
      if (typeof entry === 'string') {
        return { text: entry, bold: false };
      }
      if (entry && typeof entry === 'object' && entry.text) {
        return { text: String(entry.text), bold: Boolean(entry.bold) };
      }
      return null;
    })
    .filter(Boolean);
}

/**
 * Resolves a theme class name cleanly from CMS theme values.
 */
export function getThemeClass(theme, fallback = 'dark') {
  const resolved = theme || fallback;
  if (resolved === 'ivory') return 'theme-ivory';
  if (resolved === 'wisteria') return 'theme-wisteria';
  return 'theme-dark';
}
