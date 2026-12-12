import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowPair } from '../components/Icons';
import Footer from '../components/Footer';
import SubcategoryItemGrid from '../components/SubcategoryItemGrid';
import { fetchPublicCategoryBySlug } from '../store/slices/publicCatalogSlice';

export default function DisciplinePage({ data, categorySlug }) {
  const dispatch = useDispatch();
  const entry = useSelector((state) =>
    categorySlug ? state.publicCatalog.byCategorySlug[categorySlug] : null
  ) || {
    category: null,
    subcategories: [],
    uncategorizedItems: [],
    loading: Boolean(categorySlug),
    error: null,
  };

  useEffect(() => {
    if (categorySlug) {
      dispatch(fetchPublicCategoryBySlug(categorySlug));
    }
  }, [dispatch, categorySlug]);

  const resolvedTheme = entry.category?.theme || data.theme;
  const isIvory = resolvedTheme === 'ivory';
  const isWisteria = resolvedTheme === 'wisteria';
  const isLightTheme = isIvory || isWisteria;
  const themeClass = isIvory
    ? 'theme-ivory'
    : isWisteria
      ? 'theme-wisteria'
      : 'theme-dark';

  const pageTitle = entry.category?.name || data.title;
  const heroImage = entry.category?.heroImage || data.heroImage;
  const introParagraphs =
    data.introParagraphs && data.introParagraphs.length > 0
      ? data.introParagraphs
      : entry.category?.description
        ? [{ text: entry.category.description, bold: false }]
        : [];

  useEffect(() => {
    if (entry.category?.name) {
      document.title = `${entry.category.name} • Grow More`;
    }
  }, [entry.category?.name]);

  return (
    <main className={`transition-fade ${themeClass}`}>
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
          <div>
            <h1 className="page-title-xl forced-condensed">{pageTitle}</h1>
            {entry.category?.description && (
              <p className="forced-condensed" style={{ fontSize: '20px', opacity: 0.78, marginTop: '14px' }}>
                {entry.category.description}
              </p>
            )}
          </div>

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
                  {introParagraphs.map((p, idx) => (
                    <p key={idx} style={{ fontWeight: p.bold ? 700 : 400 }}>
                      {p.text}
                    </p>
                  ))}
                </div>
              </div>

              <div style={{ position: 'relative', aspectRatio: '16 / 10', minHeight: '320px' }}>
                <img
                  src={heroImage}
                  alt={pageTitle}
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

          <SubcategoryItemGrid
            subcategories={entry.subcategories}
            uncategorizedItems={entry.uncategorizedItems}
            loading={entry.loading}
            error={entry.error}
          />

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
