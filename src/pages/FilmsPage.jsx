import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FILMS_ARCHIVE } from '../data/projects';
import Footer from '../components/Footer';

const PAGE_SIZE = 12;

function FilmArchiveCard({ film, index }) {
  const handleEnter = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) vid.play().catch(() => {});
  };

  const handleLeave = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) vid.pause();
  };

  const delay = index >= PAGE_SIZE ? `${(index - PAGE_SIZE) * 0.1}s` : '0s';

  return (
    <Link
      to={film.to}
      className={`film-card ${index >= PAGE_SIZE ? 'fade-in' : ''}`}
      style={index >= PAGE_SIZE ? { animationDelay: delay } : undefined}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="film-card-media">
        <img src={film.posterUrl} alt={film.title} loading="lazy" />
        {film.videoUrl && (
          <video
            className="video-thumb"
            muted
            playsInline
            loop
            preload="none"
            src={film.videoUrl}
          />
        )}
      </div>
      <div>
        <h2 className="stretched-link forced-condensed">{film.title}</h2>
      </div>
    </Link>
  );
}

export default function FilmsPage({ title = 'Films' }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const hasMore = visibleCount < FILMS_ARCHIVE.length;

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, FILMS_ARCHIVE.length));
  };

  useEffect(() => {
    if (!hasMore) return;

    let timer = null;
    const onScroll = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.scrollY + window.innerHeight > document.body.scrollHeight - 500) {
          setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, FILMS_ARCHIVE.length));
        }
      }, 100);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [hasMore]);

  return (
    <main className="transition-fade theme-dark">
      <div className="container-pb subpage-wrap">
        <div className="pb-grid-12">
          <div className="pb-span-full" style={{ marginBottom: '40px' }}>
            <h1 className="page-title-xl forced-condensed">{title}</h1>
          </div>

          <div className="pb-span-full">
            <div id="films-container" className="films-grid">
              {FILMS_ARCHIVE.slice(0, visibleCount).map((film, index) => (
                <FilmArchiveCard key={film.slug} film={film} index={index} />
              ))}
            </div>

            {hasMore && (
              <div style={{ marginTop: '60px' }}>
                <button
                  type="button"
                  id="load-more-btn"
                  className="forced-condensed"
                  onClick={loadMore}
                >
                  Load More +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
