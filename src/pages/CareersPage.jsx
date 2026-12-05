import { useRef, useState } from 'react';
import { CAREERS_PAGE, SITE_INFO } from '../data/siteData';
import { ArrowPair } from '../components/Icons';
import Footer from '../components/Footer';

function RoleAccordion({ role }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  return (
    <div className="accordion-item">
      <button
        type="button"
        className={`accordion-button ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span
          className="font-georgia forced-condensed"
          style={{ display: 'block', fontSize: 'clamp(32px, 3.5vw, 60px)', lineHeight: 1.05 }}
        >
          {role.title}
        </span>
        <span className="accordion-icon" />
      </button>

      <div
        ref={contentRef}
        className="accordion-content"
        style={{
          height: isOpen && contentRef.current ? `${contentRef.current.scrollHeight}px` : '0px',
        }}
      >
        <div style={{ paddingBottom: '40px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            <div
              className="forced-condensed"
              style={{ fontSize: '22px', lineHeight: 1.3, display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div>
                <p><strong>Your Job:</strong></p>
                <p>{role.job}</p>
              </div>
              <div>
                <p><strong>Handle:</strong></p>
                <ul>
                  {role.handle.map((item) => (
                    <li key={item}>– {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p><strong>Give headaches to:</strong></p>
                <p>{role.headachesTo}</p>
              </div>
              <div>
                <p><strong>Left/right brain ratio:</strong></p>
                <p>{role.ratio}</p>
              </div>
              <div>
                <p><strong>Years of experience:</strong></p>
                <p>{role.experience}</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <a
                target="_blank"
                rel="noreferrer"
                className="link-w-arrow"
                href={`mailto:${SITE_INFO.email}?subject=Application%20for%20${encodeURIComponent(
                  role.title
                )}&body=I%20wanted%20to%20reach%20out%20regarding%20the%20${encodeURIComponent(
                  role.title
                )}%20role.`}
              >
                <span className="forced-condensed" style={{ display: 'block' }}>
                  Apply
                </span>
                <ArrowPair />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CareersPage() {
  return (
    <main className="transition-fade theme-dark" style={{ minHeight: '100vh' }}>
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <h1 className="page-title-xl forced-condensed">{CAREERS_PAGE.title}</h1>

          <div className="split-ivory-card" style={{ marginBottom: '25px' }}>
            <div className="split-2col">
              <div style={{ position: 'relative', minHeight: '360px' }}>
                <img
                  src={CAREERS_PAGE.image}
                  alt="Pierced brain artwork"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'left bottom',
                  }}
                />
              </div>

              <div
                style={{
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: '32px',
                }}
              >
                <h2 className="page-title-xl forced-condensed">
                  {CAREERS_PAGE.cardHeading}
                </h2>
                <div
                  className="forced-condensed"
                  style={{
                    fontSize: '22px',
                    lineHeight: 1.3,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                >
                  {CAREERS_PAGE.paragraphs.map((p, idx) => (
                    <p key={idx} style={{ fontWeight: p.bold ? 700 : 400 }}>
                      {p.text}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            {CAREERS_PAGE.roles.map((role) => (
              <RoleAccordion key={role.title} role={role} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
