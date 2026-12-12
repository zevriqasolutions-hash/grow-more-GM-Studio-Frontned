import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MANIFESTO_PAGE } from '../data/siteData';
import Footer from '../components/Footer';
import { fetchPublicCmsPage } from '../store/slices/publicCatalogSlice';
import { getThemeClass, normalizeParagraphs } from '../utils/publicSiteHelpers';

export default function ManifestoPage() {
  const dispatch = useDispatch();
  const pageEntry = useSelector((state) => state.publicCatalog.pagesByKey.manifesto);
  const page = pageEntry?.page;
  const content = page?.content || {};

  useEffect(() => {
    dispatch(fetchPublicCmsPage('manifesto'));
  }, [dispatch]);

  useEffect(() => {
    if (page?.seoTitle) {
      document.title = page.seoTitle;
    }
  }, [page?.seoTitle]);

  const title = page?.title || MANIFESTO_PAGE.title;
  const themeClass = getThemeClass(page?.theme, 'dark');
  const heroImage = content.heroImage || MANIFESTO_PAGE.heroImage;
  const videoUrl = content.videoUrl || MANIFESTO_PAGE.videoUrl;
  const paragraphs = normalizeParagraphs(content.paragraphs, MANIFESTO_PAGE.paragraphs);
  const shareUrl = encodeURIComponent(window.location.href);

  return (
    <main className={`transition-fade ${themeClass}`}>
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <h1 className="page-title-xl forced-condensed">{title}</h1>

          {heroImage && (
            <div className="about-hero-frame">
              <img src={heroImage} alt={title} />
            </div>
          )}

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
              {paragraphs.map((p, idx) => (
                <p key={idx} style={{ fontWeight: p.bold ? 700 : 400 }}>
                  {p.text}
                </p>
              ))}
              {videoUrl && (
                <video
                  src={videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer darkText={page?.theme === 'ivory' || page?.theme === 'wisteria'} />
    </main>
  );
}
