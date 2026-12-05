import { useEffect, useRef } from 'react';
import Swiper from 'swiper';
import 'swiper/css';
import { ABOUT_PAGE } from '../data/siteData';
import ParallaxSticker from '../components/ParallaxSticker';
import Footer from '../components/Footer';

export default function AboutPage() {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      loop: false,
      slidesPerView: 'auto',
      spaceBetween: 10,
      centeredSlides: false,
      breakpoints: {
        768: {
          loop: true,
          spaceBetween: 0,
          centeredSlides: true,
        },
      },
    });

    const container = swiperRef.current;
    const onClick = (event) => {
      const slide = event.target.closest('.swiper-slide');
      if (!slide) return;
      const slides = Array.from(container.querySelectorAll('.swiper-slide'));
      const index = slides.indexOf(slide);
      if (index > swiper.activeIndex) {
        swiper.slideNext();
      } else if (index < swiper.activeIndex) {
        swiper.slidePrev();
      }
    };

    container.addEventListener('click', onClick);
    return () => {
      container.removeEventListener('click', onClick);
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <main className="transition-fade theme-wisteria">
      <div className="container-pb subpage-wrap">
        <div className="pb-grid-12" style={{ rowGap: '30px' }}>
          <div className="pb-span-full">
            <h1 className="page-title-xl forced-condensed">{ABOUT_PAGE.title}</h1>
          </div>

          <div className="pb-span-full" style={{ position: 'relative', marginBottom: '90px' }}>
            <div className="about-hero-frame">
              <img src={ABOUT_PAGE.heroImage} alt="Grow More Behind The Scenes" />
            </div>
            <ParallaxSticker
              src={ABOUT_PAGE.topSticker}
              alt="Minding your business sticker"
              className="about-minding-sticker"
            />
          </div>
        </div>

        <div className="pb-grid-12" style={{ marginTop: '20px' }}>
          <div
            className="forced-condensed"
            style={{
              gridColumn: '1 / -1',
              maxWidth: '720px',
              marginLeft: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              fontSize: '22px',
              lineHeight: 1.3,
            }}
          >
            {ABOUT_PAGE.paragraphs.map((p, idx) => (
              <p key={idx} style={{ fontWeight: p.bold ? 700 : 300 }}>
                {p.text}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div style={{ overflow: 'hidden', padding: '0 20px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
          <div className="about-swiper" ref={swiperRef}>
            <div className="swiper-wrapper">
              {ABOUT_PAGE.btsGallery.map((imgUrl, idx) => (
                <div className="swiper-slide" key={idx}>
                  <div
                    style={{
                      position: 'relative',
                      backgroundColor: 'var(--color-ivory)',
                      borderRadius: '20px',
                      width: '100%',
                      aspectRatio: '16 / 9',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`Behind the scenes ${idx + 1}`}
                      loading="lazy"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative', height: '140px' }}>
            <ParallaxSticker
              src={ABOUT_PAGE.bottomSticker}
              alt="Signature sticker"
              className="about-minding-sticker"
            />
          </div>
        </div>
      </div>

      <div className="container-pb" style={{ paddingTop: '60px', paddingBottom: '120px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '30px',
          }}
        >
          {ABOUT_PAGE.capabilities.map((cap) => (
            <div key={cap.title} style={{ fontSize: '22px', lineHeight: 1.3 }}>
              <h2 className="forced-condensed" style={{ fontWeight: 700, marginBottom: '10px' }}>
                {cap.title}
              </h2>
              <div className="forced-condensed">
                {cap.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer darkText />
    </main>
  );
}
