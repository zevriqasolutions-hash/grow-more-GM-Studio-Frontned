import { useEffect, useRef, useState } from 'react';

export default function ParallaxSticker({ src, alt = 'Decorative sticker', className = '' }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const parallaxSpeed = -0.1;
    let originalTop = el.getBoundingClientRect().top + window.scrollY;

    const update = () => {
      const scrollPos = window.scrollY;
      const offset = (scrollPos - originalTop + window.innerHeight) * parallaxSpeed;
      el.style.transform = `translateY(${offset}px)`;
    };

    const recalc = () => {
      el.style.transform = 'translateY(0px)';
      originalTop = el.getBoundingClientRect().top + window.scrollY;
      update();
    };

    update();
    setLoaded(true);

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', recalc);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', recalc);
    };
  }, []);

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={`fly-parallax ${loaded ? 'loaded' : ''} ${className}`}
    />
  );
}
