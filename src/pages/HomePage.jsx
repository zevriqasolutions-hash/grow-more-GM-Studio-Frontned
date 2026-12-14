import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { HOME_ABOUT, SITE_INFO } from '../data/siteData';
import { ArrowPair } from '../components/Icons';
import Footer from '../components/Footer';
import { fetchPublicHomeData } from '../store/slices/publicCatalogSlice';
import { getThemeClass, normalizeParagraphs } from '../utils/publicSiteHelpers';

export default function HomePage() {
  const dispatch = useDispatch();
  const { page, featuredItems, loaded, loading, error } = useSelector(
    (state) => state.publicCatalog.home
  );

  useEffect(() => {
    dispatch(fetchPublicHomeData());
  }, [dispatch]);

  useEffect(() => {
    if (page?.seoTitle) {
      document.title = page.seoTitle;
    }
  }, [page?.seoTitle]);

  const content = page?.content || {};
  const heroShowreelUrl = content.heroShowreelUrl || SITE_INFO.heroShowreel;
  const heroShowreelAlt = content.heroShowreelAlt || 'Grow More featured showreel banner video';
  const aboutHeading = content.aboutHeading || HOME_ABOUT.heading;
  const aboutParagraphs = normalizeParagraphs(content.aboutParagraphs, HOME_ABOUT.paragraphs);
  const aboutImage = content.aboutImage || HOME_ABOUT.image;
  const aboutImageAlt = content.aboutImageAlt || 'Grow More studio';
  const ctaLabel = content.ctaLabel !== undefined ? content.ctaLabel : HOME_ABOUT.ctaLabel;
  const ctaTo = content.ctaTo !== undefined ? content.ctaTo : HOME_ABOUT.ctaTo;
  const themeClass = getThemeClass(page?.theme, 'dark');

  const projectsToRender = loaded
    ? featuredItems
    : error
      ? PROJECTS
      : [];

  return (
    <main className={`transition-fade ${themeClass}`}>
      <div className="container-pb homepage-container">
        {heroShowreelUrl && (
          <div className="hero-reel">
            <video
              autoPlay
              muted
              playsInline
              loop
              aria-label={heroShowreelAlt}
              title={heroShowreelAlt}
              src={heroShowreelUrl}
            />
          </div>
        )}

        {loading && !loaded ? (
          <div className="forced-condensed" style={{ fontSize: '20px', opacity: 0.7, padding: '20px 0 60px' }}>
            Loading featured works...
          </div>
        ) : (
          <div className="projects-grid">
            {projectsToRender.map((project) => {
              const isSplit =
                project.homeSpan === 'left-9' || project.homeSpan === 'right-9';
              const isRightMedia = project.homeSpan === 'right-9';
              const categoryLabel = project.categoryName || project.category || 'Films';
              const isNews =
                project.categorySlug === 'news-manifesto' ||
                categoryLabel.toLowerCase().includes('news');

              if (isSplit) {
                return (
                  <Link
                    key={project.id || project.slug}
                    to={project.to || `/films/${project.slug}`}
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
                            className={`label ${isNews ? 'label--news' : 'label--films'}`}
                          >
                            {categoryLabel}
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
                  key={project.id || project.slug}
                  to={project.to || `/films/${project.slug}`}
                  className={`project-card project-card--${project.homeSpan || 'full'}`}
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
                        className={`label ${isNews ? 'label--news' : 'label--films'}`}
                      >
                        {categoryLabel}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <section className="about-section">
          <div className="about-section-copy">
            <h2 className="about-section-heading forced-condensed">
              {aboutHeading}
            </h2>
            <div className="about-section-body forced-condensed">
              {aboutParagraphs.map((p, idx) => (
                <p key={idx} style={{ fontWeight: p.bold ? 700 : 300 }}>
                  {p.text}
                </p>
              ))}
            </div>
            {ctaLabel && ctaTo && (
              <div className="about-section-cta">
                <Link className="link-w-arrow" to={ctaTo}>
                  <span className="forced-condensed" style={{ display: 'block' }}>
                    {ctaLabel}
                  </span>
                  <ArrowPair />
                </Link>
              </div>
            )}
          </div>

          <div className="about-section-media">
            <img
              src={aboutImage}
              alt={aboutImageAlt}
              className="about-section-photo"
            />
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
