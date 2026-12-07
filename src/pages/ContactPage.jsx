import {
  CONTACT_PAGE,
  formatTelHref,
  isActiveUrl,
  parseContactList,
  SITE_INFO,
} from '../data/siteData';
import { ArrowPair } from '../components/Icons';
import Footer from '../components/Footer';

export default function ContactPage() {
  const emails = parseContactList(SITE_INFO.email);
  const phones = parseContactList(SITE_INFO.phone);
  const ctaHref = isActiveUrl(SITE_INFO.typeformUrl)
    ? SITE_INFO.typeformUrl
    : emails[0]
      ? `mailto:${emails[0]}`
      : '#';

  return (
    <main className="transition-fade theme-dark" style={{ minHeight: '100vh' }}>
      <div className="container-pb subpage-wrap">
        <div style={{ marginBottom: '60px' }}>
          <h1 className="page-title-xl forced-condensed" style={{ marginBottom: '40px' }}>
            {CONTACT_PAGE.title}
          </h1>
          <p
            className="font-georgia forced-condensed"
            style={{
              fontSize: 'clamp(32px, 3.5vw, 60px)',
              lineHeight: 1.05,
              marginBottom: '36px',
            }}
          >
            {CONTACT_PAGE.headline}
          </p>
          <a
            className="link-w-arrow"
            target={isActiveUrl(SITE_INFO.typeformUrl) ? '_blank' : undefined}
            rel={isActiveUrl(SITE_INFO.typeformUrl) ? 'noreferrer' : undefined}
            href={ctaHref}
          >
            <span className="forced-condensed" style={{ display: 'block' }}>
              {CONTACT_PAGE.ctaLabel}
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
                    {CONTACT_PAGE.contactPrompt}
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
                    {CONTACT_PAGE.officesPrompt}
                  </p>
                  {SITE_INFO.offices.map((office) => (
                    <p key={office.label} style={{ marginBottom: '8px' }}>
                      <a href={office.url} target="_blank" rel="noreferrer">
                        <strong>{office.label}</strong>
                      </a>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ position: 'relative', minHeight: '360px' }}>
              <img
                src={CONTACT_PAGE.image}
                alt="Grow More Studio"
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

      <Footer />
    </main>
  );
}
