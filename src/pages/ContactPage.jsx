import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  CONTACT_PAGE,
  formatTelHref,
  isActiveUrl,
} from '../data/siteData';
import { ArrowPair } from '../components/Icons';
import Footer from '../components/Footer';
import { fetchPublicCmsPage } from '../store/slices/publicCatalogSlice';
import { getThemeClass, resolveSiteInfo } from '../utils/publicSiteHelpers';

export default function ContactPage() {
  const dispatch = useDispatch();
  const pageEntry = useSelector((state) => state.publicCatalog.pagesByKey.contact);
  const siteInfoState = useSelector((state) => state.publicCatalog.site.siteInfo);

  useEffect(() => {
    dispatch(fetchPublicCmsPage('contact'));
  }, [dispatch]);

  const page = pageEntry?.page;
  const content = page?.content || {};

  useEffect(() => {
    if (page?.seoTitle) {
      document.title = page.seoTitle;
    }
  }, [page?.seoTitle]);

  const siteInfo = resolveSiteInfo(siteInfoState);
  const emails = siteInfo.emails;
  const phones = siteInfo.phones;
  const offices = siteInfo.offices;
  const typeformUrl = siteInfo.socialLinks.typeformUrl;

  const title = page?.title || CONTACT_PAGE.title;
  const themeClass = getThemeClass(page?.theme, 'dark');
  const headline = content.headline || CONTACT_PAGE.headline;
  const ctaLabel = content.ctaLabel || CONTACT_PAGE.ctaLabel;
  const contactPrompt = content.contactPrompt || CONTACT_PAGE.contactPrompt;
  const officesPrompt = content.officesPrompt || CONTACT_PAGE.officesPrompt;
  const image = content.image || CONTACT_PAGE.image;
  const imageAlt = content.imageAlt || 'Grow More Studio';
  const customCtaUrl = content.ctaUrl || '';

  const effectiveCtaUrl = isActiveUrl(customCtaUrl)
    ? customCtaUrl
    : isActiveUrl(typeformUrl)
      ? typeformUrl
      : '';

  const ctaHref = effectiveCtaUrl
    ? effectiveCtaUrl
    : emails[0]
      ? `mailto:${emails[0]}`
      : '#';

  return (
    <main className={`transition-fade ${themeClass}`} style={{ minHeight: '100vh' }}>
      <div className="container-pb subpage-wrap">
        <div style={{ marginBottom: '60px' }}>
          <h1 className="page-title-xl forced-condensed" style={{ marginBottom: '40px' }}>
            {title}
          </h1>
          <p
            className="font-georgia forced-condensed"
            style={{
              fontSize: 'clamp(32px, 3.5vw, 60px)',
              lineHeight: 1.05,
              marginBottom: '36px',
            }}
          >
            {headline}
          </p>
          <a
            className="link-w-arrow"
            target={effectiveCtaUrl ? '_blank' : undefined}
            rel={effectiveCtaUrl ? 'noreferrer' : undefined}
            href={ctaHref}
          >
            <span className="forced-condensed" style={{ display: 'block' }}>
              {ctaLabel}
            </span>
            <ArrowPair />
          </a>
        </div>

        <div className="split-ivory-card">
          <div className="split-2col">
            <div className="split-card-body">
              <div
                className="content-wrapper forced-condensed split-card-copy"
                style={{ gap: '32px' }}
              >
                <div>
                  <p style={{ marginBottom: '16px' }}>
                    {contactPrompt}
                  </p>
                  {emails.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                      {emails.map((email) => (
                        <a key={email} href={`mailto:${email}`}>
                          <strong>{email}</strong>
                        </a>
                      ))}
                    </div>
                  )}
                  {phones.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {phones.map((phone, idx) => (
                        <a key={`${phone}-${idx}`} href={`tel:${formatTelHref(phone)}`}>
                          <strong>{phone}</strong>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <p style={{ marginBottom: '16px' }}>
                    {officesPrompt}
                  </p>
                  {offices.map((office, idx) => (
                    <div key={`${office.label}-${idx}`} style={{ marginBottom: '10px' }}>
                      {isActiveUrl(office.url) && /^https?:\/\//i.test(office.url) ? (
                        <a href={office.url} target="_blank" rel="noreferrer">
                          <strong>{office.label}</strong>
                          {office.address ? <div>{office.address}</div> : null}
                        </a>
                      ) : (
                        <div>
                          <strong>{office.label}</strong>
                          {(office.address || office.url) && (
                            <div style={{ opacity: 0.85 }}>{office.address || office.url}</div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ position: 'relative', minHeight: '360px' }}>
              <img
                src={image}
                alt={imageAlt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'left bottom',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <Footer darkText={page?.theme === 'ivory' || page?.theme === 'wisteria'} />
    </main>
  );
}
