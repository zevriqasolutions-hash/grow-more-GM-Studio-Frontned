import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import Footer from '../components/Footer';

export default function NotFoundPage({ compact = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    if (!compact) {
      document.title = '404 • Page Not Found • Grow More';
    }
  }, [compact]);

  const handleGoBack = () => {
    if (location.key !== 'default') {
      navigate(-1);
    } else {
      navigate(isAdminRoute ? '/admin' : '/', { replace: true });
    }
  };

  const innerContent = (
    <div
      style={{
        minHeight: compact ? '60vh' : '72vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: '24px',
        padding: compact ? '32px 0' : '40px 0 80px',
      }}
    >
      <span
        className="font-georgia forced-condensed"
        style={{
          fontSize: 'clamp(72px, 12vw, 150px)',
          lineHeight: 0.9,
          color: '#fff229',
        }}
      >
        404
      </span>

      <h1 className="page-title-xl forced-condensed" style={{ margin: 0 }}>
        Page Not Found
      </h1>

      <p
        className="forced-condensed"
        style={{
          fontSize: 'clamp(18px, 1.8vw, 24px)',
          lineHeight: 1.4,
          maxWidth: '580px',
          opacity: 0.78,
        }}
      >
        The page <code style={{ opacity: 0.9 }}>{location.pathname}</code> does not exist or may
        have been moved.
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '14px',
          marginTop: '8px',
        }}
      >
        <button
          type="button"
          onClick={handleGoBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 22px',
            borderRadius: '999px',
            border: '1px solid #fff229',
            background: '#fff229',
            color: '#09090d',
            fontSize: '15px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={16} />
          <span>Go Back</span>
        </button>

        <Link
          to={isAdminRoute ? '/admin' : '/'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 22px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 252, 201, 0.3)',
            color: 'var(--color-ivory, #fffcc9)',
            fontSize: '15px',
            fontWeight: 600,
          }}
        >
          <Home size={16} />
          <span>{isAdminRoute ? 'Back to Dashboard' : 'Back to Home'}</span>
        </Link>
      </div>
    </div>
  );

  if (compact) {
    return innerContent;
  }

  return (
    <main className="transition-fade theme-dark" style={{ minHeight: '100vh' }}>
      <div className="container-pb subpage-wrap">{innerContent}</div>
      <Footer />
    </main>
  );
}
