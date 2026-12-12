import { Link } from 'react-router-dom';

function CategoryItemCard({ item }) {
  const handleEnter = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) vid.play().catch(() => {});
  };

  const handleLeave = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) vid.pause();
  };

  const previewImage = item.posterUrl || item.imageUrl;

  return (
    <Link
      to={item.to || `/films/${item.slug}`}
      className="film-card"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="film-card-media">
        {previewImage && <img src={previewImage} alt={item.title} loading="lazy" />}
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
        <h3 className="font-georgia text-display-sm stretched-link forced-condensed">
          {item.title}
        </h3>
        {(item.subtitle || item.client) && (
          <p
            className="forced-condensed"
            style={{
              fontSize: '16px',
              marginTop: '6px',
              opacity: 0.72,
            }}
          >
            {item.subtitle || item.client}
          </p>
        )}
      </div>
    </Link>
  );
}

/**
 * Renders published category data grouped cleanly under each Subcategory title.
 */
export default function SubcategoryItemGrid({
  subcategories = [],
  uncategorizedItems = [],
  loading = false,
  error = null,
}) {
  if (loading) {
    return (
      <div className="forced-condensed" style={{ fontSize: '20px', opacity: 0.7, padding: '20px 0' }}>
        Loading category items...
      </div>
    );
  }

  if (error) {
    return (
      <div className="forced-condensed" style={{ fontSize: '18px', opacity: 0.75, padding: '20px 0' }}>
        {error}
      </div>
    );
  }

  const nonEmptySubcategories = subcategories.filter((sub) => sub.items && sub.items.length > 0);
  const hasAnyItems = nonEmptySubcategories.length > 0 || uncategorizedItems.length > 0;

  if (!hasAnyItems) {
    return (
      <div className="forced-condensed" style={{ fontSize: '20px', opacity: 0.68, padding: '20px 0' }}>
        No published items in this category yet.
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
      {nonEmptySubcategories.map((sub) => (
        <section key={sub.id}>
          <div
            style={{
              marginBottom: '28px',
              paddingBottom: '12px',
              borderBottom: '1px solid rgba(128, 128, 128, 0.28)',
            }}
          >
            <h2
              className="font-georgia forced-condensed"
              style={{
                fontSize: 'clamp(28px, 3.2vw, 52px)',
                lineHeight: 1.08,
                color: 'inherit',
                marginBottom: sub.description ? '10px' : 0,
              }}
            >
              {sub.name}
            </h2>
            {sub.description && (
              <p className="forced-condensed" style={{ fontSize: '18px', opacity: 0.75 }}>
                {sub.description}
              </p>
            )}
          </div>

          <div className="films-grid">
            {sub.items.map((item) => (
              <CategoryItemCard key={item.id || item.slug} item={item} />
            ))}
          </div>
        </section>
      ))}

      {uncategorizedItems.length > 0 && (
        <section>
          <div
            style={{
              marginBottom: '28px',
              paddingBottom: '12px',
              borderBottom: '1px solid rgba(128, 128, 128, 0.28)',
            }}
          >
            <h2
              className="font-georgia forced-condensed"
              style={{
                fontSize: 'clamp(28px, 3.2vw, 52px)',
                lineHeight: 1.08,
                color: 'inherit',
                marginBottom: 0,
              }}
            >
              {nonEmptySubcategories.length > 0 ? 'More Works' : 'Uncategorized'}
            </h2>
          </div>
          <div className="films-grid">
            {uncategorizedItems.map((item) => (
              <CategoryItemCard key={item.id || item.slug} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
