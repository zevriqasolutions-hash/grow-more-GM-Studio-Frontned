import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import SubcategoryItemGrid from '../components/SubcategoryItemGrid';
import { fetchPublicCategoryBySlug } from '../store/slices/publicCatalogSlice';
import { getThemeClass } from '../utils/publicSiteHelpers';

export default function FilmsPage({
  title,
  categorySlug,
}) {
  const { slug: routeSlug } = useParams();
  const resolvedSlug = categorySlug || routeSlug || 'films-video-production';

  const dispatch = useDispatch();
  const entry = useSelector((state) => state.publicCatalog.byCategorySlug[resolvedSlug]) || {
    category: null,
    subcategories: [],
    uncategorizedItems: [],
    loading: true,
    error: null,
  };

  useEffect(() => {
    if (resolvedSlug) {
      dispatch(fetchPublicCategoryBySlug(resolvedSlug));
    }
  }, [dispatch, resolvedSlug]);

  const resolvedTitle = title || entry.category?.name || 'Films';
  const themeClass = getThemeClass(entry.category?.theme, 'dark');
  const isLightTheme = entry.category?.theme === 'ivory' || entry.category?.theme === 'wisteria';

  useEffect(() => {
    if (!title && entry.category?.name) {
      document.title = `${entry.category.name} • Grow More`;
    }
  }, [title, entry.category?.name]);

  return (
    <main className={`transition-fade ${themeClass}`}>
      <div className="container-pb subpage-wrap">
        <div className="pb-grid-12">
          <div className="pb-span-full" style={{ marginBottom: '40px' }}>
            <h1 className="page-title-xl forced-condensed">{resolvedTitle}</h1>
            {entry.category?.description && (
              <p className="forced-condensed" style={{ fontSize: '20px', opacity: 0.78, marginTop: '14px' }}>
                {entry.category.description}
              </p>
            )}
          </div>

          <div className="pb-span-full">
            <SubcategoryItemGrid
              subcategories={entry.subcategories}
              uncategorizedItems={entry.uncategorizedItems}
              loading={entry.loading}
              error={entry.error}
            />
          </div>
        </div>
      </div>

      <Footer darkText={isLightTheme} />
    </main>
  );
}
