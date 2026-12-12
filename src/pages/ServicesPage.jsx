import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SERVICES_PAGE } from '../data/siteData';
import ParallaxSticker from '../components/ParallaxSticker';
import Footer from '../components/Footer';
import { fetchPublicCmsPage } from '../store/slices/publicCatalogSlice';
import { getThemeClass, normalizeParagraphs } from '../utils/publicSiteHelpers';

export default function ServicesPage() {
  const dispatch = useDispatch();
  const pageEntry = useSelector((state) => state.publicCatalog.pagesByKey.services);
  const page = pageEntry?.page;
  const content = page?.content || {};

  useEffect(() => {
    dispatch(fetchPublicCmsPage('services'));
  }, [dispatch]);

  useEffect(() => {
    if (page?.seoTitle) {
      document.title = page.seoTitle;
    }
  }, [page?.seoTitle]);

  const title = page?.title || SERVICES_PAGE.title;
  const themeClass = getThemeClass(page?.theme, 'ivory');
  const heroImage = content.heroImage || SERVICES_PAGE.heroImage;
  const stamp = content.stamp || SERVICES_PAGE.stamp;
  const introParagraphs = normalizeParagraphs(
    content.introParagraphs,
    SERVICES_PAGE.introParagraphs
  );
  const stages =
    Array.isArray(content.stages) && content.stages.length > 0
      ? content.stages
      : SERVICES_PAGE.stages;
  const trucks =
    Array.isArray(content.trucks) && content.trucks.length > 0
      ? content.trucks
      : SERVICES_PAGE.trucks;

  return (
    <main className={`transition-fade ${themeClass}`}>
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
          <h1 className="page-title-xl forced-condensed">{title}</h1>

          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <div className="services-hero-box">
              <div className="split-2col">
                <div className="split-card-body">
                  <div className="forced-condensed split-card-copy">
                    {introParagraphs.map((p, idx) => (
                      <p key={idx} style={{ fontWeight: p.bold ? 700 : 400 }}>
                        {p.text}
                      </p>
                    ))}
                  </div>
                </div>

                <div style={{ position: 'relative', aspectRatio: '1 / 1' }}>
                  <img
                    src={heroImage}
                    alt="Grow More production services"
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

            {stamp && (
              <ParallaxSticker
                src={stamp}
                alt="Grow More Stamp"
                className="services-stamp"
              />
            )}
          </div>

          <div className="services-stages-row" style={{ padding: '20px 0 40px' }}>
            {stages.map((stage) => (
              <div key={stage.title}>
                <h2
                  className="font-georgia forced-condensed"
                  style={{
                    fontSize: 'clamp(32px, 3.5vw, 60px)',
                    lineHeight: 1.05,
                    marginBottom: '20px',
                  }}
                >
                  {stage.title}
                </h2>
                <div
                  className="forced-condensed"
                  style={{ fontSize: '22px', lineHeight: 1.25 }}
                >
                  {(stage.items || []).map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h2
              className="page-title-xl forced-condensed"
              style={{ marginBottom: '50px' }}
            >
              Production trucks
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {trucks.map((truck) => {
                const leftSpecs = Array.isArray(truck.leftSpecs) ? truck.leftSpecs : [];
                const rightSpecs = Array.isArray(truck.rightSpecs) ? truck.rightSpecs : [];
                return (
                  <div key={truck.name} className="truck-card">
                    <div className="split-2col" style={{ alignItems: 'center' }}>
                      <div>
                        <img
                          src={truck.image}
                          alt={truck.name}
                          style={{
                            width: '100%',
                            aspectRatio: '16 / 9',
                            objectFit: 'contain',
                          }}
                        />
                      </div>

                      <div>
                        <h3
                          className="font-georgia forced-condensed"
                          style={{
                            fontSize: 'clamp(32px, 3.5vw, 60px)',
                            lineHeight: 1.05,
                            marginBottom: '24px',
                          }}
                        >
                          {truck.name}
                        </h3>
                        {truck.description && (
                          <p
                            className="forced-condensed"
                            style={{
                              fontSize: '22px',
                              lineHeight: 1.25,
                              marginBottom: leftSpecs.length || rightSpecs.length ? '30px' : 0,
                              whiteSpace: 'pre-line',
                            }}
                          >
                            {truck.description}
                          </p>
                        )}

                        {(leftSpecs.length > 0 || rightSpecs.length > 0) && (
                          <div className="truck-specs-grid">
                            <div className="forced-condensed truck-specs-col">
                              {leftSpecs.map((spec) => (
                                <div key={spec.heading}>
                                  <p style={{ fontWeight: 700 }}>{spec.heading}</p>
                                  {(spec.items || []).map((item) => (
                                    <p key={item}>{item}</p>
                                  ))}
                                </div>
                              ))}
                            </div>

                            <div className="forced-condensed truck-specs-col">
                              {rightSpecs.map((spec) => (
                                <div key={spec.heading}>
                                  <p style={{ fontWeight: 700 }}>{spec.heading}</p>
                                  {(spec.items || []).map((item) => (
                                    <p key={item}>{item}</p>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Footer darkText={page?.theme !== 'dark'} />
    </main>
  );
}
