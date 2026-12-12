import { useRef, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { FILMS_ARCHIVE, PROJECTS } from '../data/projects';
import Footer from '../components/Footer';
import { fetchPublicItemBySlug } from '../store/slices/publicCatalogSlice';

export default function FilmDetailPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { itemDetail } = useSelector((state) => state.publicCatalog);

  useEffect(() => {
    if (slug) {
      dispatch(fetchPublicItemBySlug(slug));
    }
  }, [dispatch, slug]);

  const allFallbackFilms = [...PROJECTS.filter((p) => !p.isNews), ...FILMS_ARCHIVE];
  const uniqueFallback = Array.from(new Map(allFallbackFilms.map((f) => [f.slug, f])).values());
  const fallbackIndex = uniqueFallback.findIndex((f) => f.slug === slug);
  const fallbackFilm = fallbackIndex >= 0 ? uniqueFallback[fallbackIndex] : null;
  const fallbackNext =
    fallbackIndex >= 0
      ? uniqueFallback[(fallbackIndex + 1) % uniqueFallback.length]
      : uniqueFallback[0];

  const isCurrentBackendItem = itemDetail.slug === slug && itemDetail.item;
  const film = isCurrentBackendItem ? itemDetail.item : fallbackFilm;
  const nextFilm = isCurrentBackendItem ? itemDetail.nextItem : fallbackNext;

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [slug]);

  const togglePlay = () => {
    if (film?.videoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } else if (film?.vimeoId) {
      setIsPlaying(true);
    }
  };

  const shareUrl = encodeURIComponent(window.location.href);

  if (itemDetail.loading && !film) {
    return (
      <main className="transition-fade theme-dark">
        <div className="container-pb film-detail-wrap">
          <p className="forced-condensed" style={{ fontSize: '22px', opacity: 0.75 }}>
            Loading project details...
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!film) {
    return (
      <main className="transition-fade theme-dark">
        <div className="container-pb film-detail-wrap">
          <h1 className="page-title-xl forced-condensed" style={{ marginBottom: '20px' }}>
            Project Not Found
          </h1>
          <Link to="/films" className="forced-condensed" style={{ fontSize: '20px', textDecoration: 'underline' }}>
            Back to Films
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="transition-fade theme-dark">
      <div className="container-pb film-detail-wrap">
        <div className="pb-grid-12" style={{ rowGap: '30px' }}>
          <div className="pb-span-full">
            <div
              className={`video-wrapper ${isPlaying ? 'is-playing' : 'is-paused'}`}
              onClick={togglePlay}
            >
              {!isPlaying && (film.videoUrl || film.vimeoId) && (
                <img
                  className="play-btn"
                  src="/assets/play_button.svg"
                  alt="Play"
                />
              )}

              {film.videoUrl ? (
                <video
                  ref={videoRef}
                  src={film.videoUrl}
                  poster={film.posterUrl || film.imageUrl}
                  controls={isPlaying}
                  playsInline
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
              ) : isPlaying && film.vimeoId ? (
                <iframe
                  title={film.title}
                  src={`https://player.vimeo.com/video/${film.vimeoId}?autoplay=1`}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  style={{ width: '100%', height: '100%', border: 0 }}
                />
              ) : (
                <img
                  src={film.posterUrl || film.imageUrl}
                  alt={film.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div
            className="pb-span-full"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px',
              marginTop: '10px',
            }}
          >
            <div>
              {(film.categoryName || film.subcategoryName) && (
                <p
                  className="forced-condensed"
                  style={{ fontSize: '15px', opacity: 0.65, marginBottom: '8px', textTransform: 'uppercase' }}
                >
                  {[film.categoryName, film.subcategoryName].filter(Boolean).join(' • ')}
                </p>
              )}
              <h1
                className="font-georgia forced-condensed"
                style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: 1.05, marginBottom: '10px' }}
              >
                {film.title}
              </h1>
              {film.client && (
                <p className="forced-condensed text-display-xs" style={{ fontWeight: 300 }}>
                  {film.client}
                </p>
              )}
              {film.description && (
                <p
                  className="forced-condensed"
                  style={{
                    fontWeight: 300,
                    fontSize: '18px',
                    lineHeight: 1.45,
                    marginTop: '14px',
                    opacity: 0.85,
                  }}
                >
                  {film.description}
                </p>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <h3 className="forced-condensed text-display-xs" style={{ fontWeight: 700, marginBottom: '6px' }}>
                  Director
                </h3>
                <p className="forced-condensed text-display-xs" style={{ fontWeight: 300 }}>
                  {film.director || 'Grow More'}
                </p>
              </div>

              <div>
                <h3 className="forced-condensed text-display-xs" style={{ fontWeight: 700, marginBottom: '6px' }}>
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
            </div>
          </div>
        </div>
      </div>

      {nextFilm && (
        <div className="container-pb" style={{ marginTop: '80px', paddingBottom: '75px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2
              className="font-georgia forced-condensed"
              style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: 1.05 }}
            >
              Next Film
            </h2>
            <Link to={nextFilm.to} className="next-film">
              <img src={nextFilm.posterUrl || nextFilm.imageUrl} alt={nextFilm.title} />
            </Link>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
