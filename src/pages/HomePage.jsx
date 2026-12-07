import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { HOME_ABOUT, SITE_INFO } from '../data/siteData';
import { ArrowPair } from '../components/Icons';
import ParallaxSticker from '../components/ParallaxSticker';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <main className="transition-fade theme-dark">
      <div className="container-pb homepage-container">
        <div className="hero-reel">
          <video
            autoPlay
            muted
            playsInline
            loop
            src={SITE_INFO.heroShowreel}
          />
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => {
            const isSplit =
              project.homeSpan === 'left-9' || project.homeSpan === 'right-9';
            const isRightMedia = project.homeSpan === 'right-9';

            if (isSplit) {
              return (
                <Link
                  key={project.slug}
                  to={project.to}
                  className={`project-card project-card--split ${
                    isRightMedia
                      ? 'project-card--split-right'
                      : 'project-card--split-left'
                  }`}
                >
                  <div className="project-split-layout">
                    <div className="project-card-media project-split-media">
                      {project.videoUrl ? (
                        <video
                          autoPlay
                          muted
                          playsInline
                          loop
                          poster={project.posterUrl}
                          src={project.videoUrl}
                        />
                      ) : (
                        <img
                          src={project.imageUrl || project.posterUrl}
                          alt={project.title}
                          loading="lazy"
                        />
                      )}
                    </div>

                    <div className="project-side-info">
                      <div className="project-side-body">
                        <h3 className="project-side-title forced-condensed">
                          {project.title}
                        </h3>
                        {project.description && (
                          <p className="project-side-desc forced-condensed">
                            {project.description}
                          </p>
                        )}
                      </div>

                      <div className="project-side-top">
                        <div
                          className={`label ${
                            project.category === 'News'
                              ? 'label--news'
                              : 'label--films'
                          }`}
                        >
                          {project.category}
                        </div>
                        {project.client && (
                          <span className="project-side-client forced-condensed">
                            {project.client}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={project.slug}
                to={project.to}
                className={`project-card project-card--${project.homeSpan}`}
              >
                <div className="project-card-media">
                  {project.videoUrl ? (
                    <video
                      autoPlay
                      muted
                      playsInline
                      loop
                      poster={project.posterUrl}
                      src={project.videoUrl}
                    />
                  ) : (
                    <img
                      src={project.imageUrl || project.posterUrl}
                      alt={project.title}
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="project-meta">
                  <div className="project-info">
                    <span className="project-title forced-condensed">
                      {project.title}
                    </span>
                    <div
                      className={`label ${
                        project.category === 'News'
                          ? 'label--news'
                          : 'label--films'
                      }`}
                    >
                      {project.category}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <section className="about-section">
          <div className="about-section-copy">
            <h2 className="about-section-heading forced-condensed">
              {HOME_ABOUT.heading}
            </h2>
            <div className="about-section-body forced-condensed">
              {HOME_ABOUT.paragraphs.map((p, idx) => (
                <p key={idx} style={{ fontWeight: p.bold ? 700 : 300 }}>
                  {p.text}
                </p>
              ))}
            </div>
            {HOME_ABOUT.ctaLabel && HOME_ABOUT.ctaTo && (
              <div className="about-section-cta">
                <Link className="link-w-arrow" to={HOME_ABOUT.ctaTo}>
                  <span className="forced-condensed" style={{ display: 'block' }}>
                    {HOME_ABOUT.ctaLabel}
                  </span>
                  <ArrowPair />
                </Link>
              </div>
            )}
          </div>

          <div className="about-section-media">
            {/* <ParallaxSticker
              src={HOME_ABOUT.sticker}
              alt="It's mental sticker"
              className="about-home-sticker"
            /> */}
            <img
              src={HOME_ABOUT.image}
              alt="Grow More studio"
              className="about-section-photo"
            />
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
