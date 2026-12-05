import { SERVICES_PAGE } from '../data/siteData';
import ParallaxSticker from '../components/ParallaxSticker';
import Footer from '../components/Footer';

export default function ServicesPage() {
  return (
    <main className="transition-fade theme-ivory">
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
          <h1 className="page-title-xl forced-condensed">{SERVICES_PAGE.title}</h1>

          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <div className="services-hero-box">
              <div className="split-2col">
                <div style={{ padding: '40px', display: 'flex', alignItems: 'center' }}>
                  <div
                    className="forced-condensed"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                      fontSize: '22px',
                      lineHeight: 1.25,
                    }}
                  >
                    {SERVICES_PAGE.introParagraphs.map((p, idx) => (
                      <p key={idx} style={{ fontWeight: p.bold ? 700 : 400 }}>
                        {p.text}
                      </p>
                    ))}
                  </div>
                </div>

                <div style={{ position: 'relative', aspectRatio: '1 / 1' }}>
                  <img
                    src={SERVICES_PAGE.heroImage}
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

            <ParallaxSticker
              src={SERVICES_PAGE.stamp}
              alt="Grow More Stamp"
              className="services-stamp"
            />
          </div>

          <div className="services-stages-row" style={{ padding: '20px 0 40px' }}>
            {SERVICES_PAGE.stages.map((stage) => (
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
                  {stage.items.map((item) => (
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
              {SERVICES_PAGE.trucks.map((truck) => (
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
                      <p
                        className="forced-condensed"
                        style={{
                          fontSize: '22px',
                          lineHeight: 1.25,
                          marginBottom: '30px',
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {truck.description}
                      </p>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                          gap: '20px',
                        }}
                      >
                        <div
                          className="forced-condensed"
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '18px',
                            fontSize: '20px',
                            lineHeight: 1.25,
                          }}
                        >
                          {truck.leftSpecs.map((spec) => (
                            <div key={spec.heading}>
                              <p style={{ fontWeight: 700 }}>{spec.heading}</p>
                              {spec.items.map((item) => (
                                <p key={item}>{item}</p>
                              ))}
                            </div>
                          ))}
                        </div>

                        <div
                          className="forced-condensed"
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '18px',
                            fontSize: '20px',
                            lineHeight: 1.25,
                          }}
                        >
                          {truck.rightSpecs.map((spec) => (
                            <div key={spec.heading}>
                              <p style={{ fontWeight: 700 }}>{spec.heading}</p>
                              {spec.items.map((item) => (
                                <p key={item}>{item}</p>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer darkText />
    </main>
  );
}
