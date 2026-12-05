import { MANIFESTO_PAGE } from '../data/siteData';
import Footer from '../components/Footer';

export default function ManifestoPage() {
  const shareUrl = encodeURIComponent(window.location.href);

  return (
    <main className="transition-fade theme-dark">
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <h1 className="page-title-xl forced-condensed">{MANIFESTO_PAGE.title}</h1>

          <div className="about-hero-frame">
            <img src={MANIFESTO_PAGE.heroImage} alt={MANIFESTO_PAGE.title} />
          </div>

          <div className="manifesto-body-grid">
            <div>
              <h3 className="forced-condensed text-display-xs" style={{ fontWeight: 700, marginBottom: '8px' }}>
                Share
              </h3>
              <ul className="content-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <li className="forced-condensed text-display-xs" style={{ fontWeight: 300 }}>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Facebook
                  </a>
                </li>
                <li className="forced-condensed text-display-xs" style={{ fontWeight: 300 }}>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${shareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Twitter
                  </a>
                </li>
                <li className="forced-condensed text-display-xs" style={{ fontWeight: 300 }}>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div
              className="post-content-wrapper forced-condensed text-display-xs"
              style={{ lineHeight: 1.3 }}
            >
              {MANIFESTO_PAGE.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <video
                src={MANIFESTO_PAGE.videoUrl}
                controls
                playsInline
                preload="metadata"
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
