import { Link } from 'react-router-dom';
import { ArrowPair } from '../components/Icons';
import Footer from '../components/Footer';

export default function DisciplinePage({ data }) {
  const isIvory = data.theme === 'ivory';
  const isWisteria = data.theme === 'wisteria';
  const isLightTheme = isIvory || isWisteria;
  const themeClass = isIvory
    ? 'theme-ivory'
    : isWisteria
      ? 'theme-wisteria'
      : 'theme-dark';

  const handleVideoEnter = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) vid.play().catch(() => {});
  };

  const handleVideoLeave = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) vid.pause();
  };

  return (
    <main className={`transition-fade ${themeClass}`}>
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
          <h1 className="page-title-xl forced-condensed">{data.title}</h1>

          <div
            className={isLightTheme ? 'services-hero-box' : 'split-ivory-card'}
            style={
              isWisteria
                ? { background: 'var(--color-ivory)' }
                : undefined
            }
          >
            <div className="split-2col">
              <div className="split-card-body">
                <div className="forced-condensed split-card-copy">
                  {data.introParagraphs.map((p, idx) => (
                    <p key={idx} style={{ fontWeight: p.bold ? 700 : 400 }}>
                      {p.text}
                    </p>
                  ))}
                </div>
              </div>

              <div style={{ position: 'relative', aspectRatio: '16 / 10', minHeight: '320px' }}>
                <img
                  src={data.heroImage}
                  alt={data.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                />
              </div>
            </div>
          </div>

          {data.showcaseItems && data.showcaseItems.length > 0 && (
            <div>
              <h2
                className="font-georgia forced-condensed"
                style={{
                  fontSize: 'clamp(32px, 3.5vw, 60px)',
                  lineHeight: 1.05,
                  marginBottom: '40px',
                }}
              >
                {data.showcaseHeading}
              </h2>

              <div className="films-grid">
                {data.showcaseItems.map((item) => {
                  const cardInner = (
                    <>
                      <div className="film-card-media">
                        <img src={item.posterUrl} alt={item.title} loading="lazy" />
                        {item.videoUrl && (
                          <video
                            className="video-thumb"
                            muted
                            playsInline
                            loop
                            preload="none"
                            src={item.videoUrl}
                          />
                        )}
                      </div>
                      <div>
                        <h3
                          className={`font-georgia text-display-sm forced-condensed ${
                            item.to ? 'stretched-link' : ''
                          }`}
                        >
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p
                            className="forced-condensed"
                            style={{
                              fontSize: '16px',
                              marginTop: '6px',
                              opacity: 0.72,
                            }}
                          >
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </>
                  );

                  return item.to ? (
                    <Link
                      key={item.title}
                      to={item.to}
                      className="film-card"
                      onMouseEnter={handleVideoEnter}
                      onMouseLeave={handleVideoLeave}
                    >
                      {cardInner}
                    </Link>
                  ) : (
                    <div
                      key={item.title}
                      className="film-card"
                      onMouseEnter={handleVideoEnter}
                      onMouseLeave={handleVideoLeave}
                    >
                      {cardInner}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {data.capabilities && data.capabilities.length > 0 && (
            <div className="services-stages-row" style={{ padding: '20px 0' }}>
              {data.capabilities.map((stage) => (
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
                    style={{ fontSize: '22px', lineHeight: 1.3 }}
                  >
                    {stage.items.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div>
            <Link className="link-w-arrow" to="/contact">
              <span className="forced-condensed" style={{ display: 'block' }}>
                Start a project
              </span>
              <ArrowPair />
            </Link>
          </div>
        </div>
      </div>

      <Footer darkText={isLightTheme} />
    </main>
  );
}
