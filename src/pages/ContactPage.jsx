import { CONTACT_PAGE, SITE_INFO } from '../data/siteData';
import { ArrowPair } from '../components/Icons';
import Footer from '../components/Footer';

export default function ContactPage() {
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
            target="_blank"
            rel="noreferrer"
            href={SITE_INFO.typeformUrl}
          >
            <span className="forced-condensed" style={{ display: 'block' }}>
              {CONTACT_PAGE.ctaLabel}
            </span>
            <ArrowPair />
          </a>
        </div>

        <div className="split-ivory-card">
          <div className="split-2col">
            <div
              style={{
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div
                className="content-wrapper forced-condensed"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '40px',
                  fontSize: '22px',
                  lineHeight: 1.3,
                }}
              >
                <div>
                  <p style={{ marginBottom: '16px' }}>
                    If something’s picking your brain, let us know at:
                  </p>
                  <p>
                    <a href={`mailto:${SITE_INFO.email}`}>
                      <strong>{SITE_INFO.email}</strong>
                    </a>
                    <br />
                    <a href={`tel:${SITE_INFO.phone}`}>
                      <strong>{SITE_INFO.phone}</strong>
                    </a>
                  </p>
                </div>

                <div>
                  <p style={{ marginBottom: '16px' }}>
                    If you want more madness, visit us at:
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
