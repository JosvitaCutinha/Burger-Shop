import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FALLBACK_HERO,
  FALLBACK_SLIDER_1,
  FALLBACK_SLIDER_2,
  IMG_HERO,
  IMG_SLIDER_1,
  IMG_SLIDER_2,
  IMG_BURGER_QUOTES,
  FALLBACK_BURGER_QUOTES,
} from '../assets/images';
import styles from './Home.module.css';

const slides = [
  { bg: IMG_HERO,     fallback: FALLBACK_HERO,     tag: 'The Best',      title1: 'BURGER',    title2: 'BACHELOR',  script: 'BurgerStack' },
  { bg: IMG_SLIDER_1, fallback: FALLBACK_SLIDER_1, tag: 'Fresh Daily',   title1: 'STACKED',   title2: 'LOADED',    script: 'Your Way'    },
  { bg: IMG_SLIDER_2, fallback: FALLBACK_SLIDER_2, tag: 'Crispy & Bold', title1: 'CRISPY',    title2: 'CHICKEN',   script: 'Perfection'  },
];

function useImageSrc(local, fallback) {
  const [src, setSrc] = useState(local);
  useEffect(() => {
    const img = new Image();
    img.src = local;
    img.onerror = () => setSrc(fallback);
  }, [local, fallback]);
  return src;
}

export default function Home() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);

  // Auto-advance slider
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[active];

  return (
    <div className={styles.page}>

      {/* ── Hero Slider ── */}
      <section className={styles.hero}>
        {slides.map((s, i) => (
          <HeroSlide key={i} slide={s} active={i === active} />
        ))}

        {/* Content */}
        <div className={styles.heroContent}>
          <span className={styles.tag}>{slide.tag}</span>
          <h1 className={styles.headline}>
            <span className={styles.bold}>{slide.title1}</span>
            <span className={styles.bold}>{slide.title2}</span>
            <span className={styles.script}>{slide.script}</span>
          </h1>
          <p className={styles.sub}>Fresh ingredients. Bold flavors. Built your way.</p>
          <div className={styles.heroBtns}>
            <button onClick={() => navigate('/menu')} className={styles.ctaPrimary}>Order Now</button>
            <button onClick={() => navigate('/menu?customize=true')} className={styles.ctaOutline}>Customize</button>
          </div>
        </div>

        {/* Dots */}
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>

        {/* Arrows */}
        <button className={`${styles.arrow} ${styles.arrowLeft}`}
          onClick={() => setActive((p) => (p - 1 + slides.length) % slides.length)}>‹</button>
        <button className={`${styles.arrow} ${styles.arrowRight}`}
          onClick={() => setActive((p) => (p + 1) % slides.length)}>›</button>
      </section>

      {/* ── Stats Bar ── */}
      <section className={styles.statsBar}>
        {[
          { value: '50+',  label: 'Menu Items'       },
          { value: '10K+', label: 'Happy Customers'  },
          { value: '100%', label: 'Fresh Daily'       },
          { value: '4.9★', label: 'Avg Rating'        },
        ].map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── Quotes Section ── */}
      <QuotesSection />

      {/* ── Showcase Strip ── */}
      <ShowcaseStrip navigate={navigate} />

      {/* ── CTA Banner ── */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerOverlay} />
        <div className={styles.ctaBannerContent}>
          <p className={styles.sectionTag}>Ready?</p>
          <h2>Build Your Perfect Stack</h2>
          <p>Choose from our menu or customize every single ingredient yourself.</p>
          <button onClick={() => navigate('/menu')} className={styles.ctaPrimary}>
            Explore the Menu
          </button>
        </div>
      </section>

    </div>
  );
}

/* ── Sub-components ── */

function HeroSlide({ slide, active }) {
  const src = useImageSrc(slide.bg, slide.fallback);
  return (
    <div
      className={`${styles.slide} ${active ? styles.slideActive : ''}`}
      style={{ backgroundImage: `url(${src})` }}
    >
      <div className={styles.slideOverlay} />
      <div className={styles.spotlight} />
    </div>
  );
}

function ShowcaseStrip({ navigate }) {
  const items = [
    { local: IMG_HERO,     fallback: FALLBACK_HERO,     label: 'Double Smash'     },
    { local: IMG_SLIDER_1, fallback: FALLBACK_SLIDER_1, label: 'Classic Stack'    },
    { local: IMG_SLIDER_2, fallback: FALLBACK_SLIDER_2, label: 'Crispy Chicken'   },
  ];
  return (
    <section className={styles.showcase}>
      <p className={styles.sectionTag} style={{ textAlign: 'center' }}>Fan Favourites</p>
      <h2 className={styles.showcaseTitle}>Most Ordered</h2>
      <div className={styles.showcaseGrid}>
        {items.map((item) => (
          <ShowcaseCard key={item.label} item={item} navigate={navigate} />
        ))}
      </div>
    </section>
  );
}

function ShowcaseCard({ item, navigate }) {
  const src = useImageSrc(item.local, item.fallback);
  return (
    <div className={styles.showcaseCard} onClick={() => navigate('/menu')}>
      <img src={src} alt={item.label} className={styles.showcaseImg} />
      <div className={styles.showcaseCardOverlay}>
        <span>{item.label}</span>
        <button className={styles.showcaseBtn}>Order Now</button>
      </div>
    </div>
  );
}

const quotes = [
  { text: "A burger a day keeps the sadness away.", author: "— Every Burger Lover" },
  { text: "Life is too short for a bad burger.", author: "— BurgerStack Kitchen" },
  { text: "Between the buns is where magic happens.", author: "— Chef Marcus Webb" },
  { text: "You can't buy happiness, but you can buy a burger. Same thing.", author: "— Anonymous" },
  { text: "A great burger is a work of art you can eat.", author: "— BurgerStack" },
  { text: "Forget love — I'd rather fall in cheese.", author: "— The Cheese Lovers Club" },
];

function QuotesSection() {
  const [burgerIconSrc, setBurgerIconSrc] = useState(IMG_BURGER_QUOTES);

  useEffect(() => {
    const img = new Image();
    img.src = IMG_BURGER_QUOTES;
    img.onerror = () => setBurgerIconSrc(FALLBACK_BURGER_QUOTES);
  }, []);

  return (
    <section className={styles.quotesSection}>
      {/* Header */}
      <div className={styles.quotesHeader}>
        <p className={styles.sectionTag}>Words to Eat By</p>
        <h2 className={styles.quotesTitle}>Burger Wisdom</h2>
      </div>

      <div className={styles.quotesLayout}>
        {/* Left column — 3 quotes */}
        <div className={styles.quotesCol}>
          {quotes.slice(0, 3).map((q, i) => (
            <QuoteCard key={i} quote={q} />
          ))}
        </div>

        {/* Center — burger illustration */}
        <div className={styles.quotesBurgerWrap}>
          <div className={styles.quotesBurgerGlow} />
          <img
            src={burgerIconSrc}
            alt="Burger illustration"
            className={styles.quotesBurgerImg}
            onError={() => setBurgerIconSrc(FALLBACK_BURGER_QUOTES)}
          />
          <p className={styles.quotesBurgerCaption}>
            "Crafted with love,<br />served with pride."
          </p>
        </div>

        {/* Right column — 3 quotes */}
        <div className={styles.quotesCol}>
          {quotes.slice(3).map((q, i) => (
            <QuoteCard key={i} quote={q} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteCard({ quote }) {
  return (
    <div className={styles.quoteCard}>
      <div className={styles.quoteAccent} />
      <p className={styles.quoteText}>{quote.text}</p>
      <div className={styles.quoteFooter}>
        <span className={styles.quoteDash} />
        <span className={styles.quoteAuthor}>{quote.author.replace('— ', '')}</span>
      </div>
    </div>
  );
}
