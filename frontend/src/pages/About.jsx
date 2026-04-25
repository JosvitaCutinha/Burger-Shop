import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IMG_ABOUT_HERO, FALLBACK_ABOUT_HERO,
  IMG_ABOUT_RING, FALLBACK_ABOUT_RING,
  IMG_SLIDER_1,   FALLBACK_SLIDER_1,
  IMG_SLIDER_2,   FALLBACK_SLIDER_2,
} from '../assets/images';
import Logo from '../components/Logo';
import styles from './About.module.css';

function useImageSrc(local, fallback) {
  const [src, setSrc] = useState(local);
  useEffect(() => {
    const img = new Image();
    img.src = local;
    img.onerror = () => setSrc(fallback);
  }, [local, fallback]);
  return src;
}

const features = [
  { title: 'Fresh Ingredients', desc: 'Every patty is made from locally sourced beef, never frozen, prepared fresh each morning.' },
  { title: 'Secret Sauce',      desc: 'Our signature blend has been perfected over years — bold, smoky, and totally addictive.'   },
  { title: 'Baked Daily',       desc: 'Brioche buns baked in-house every single day. Soft, golden, and worth every bite.'         },
  { title: 'Bold Flavors',      desc: 'We layer flavors intentionally — every ingredient earns its place in the stack.'           },
  { title: 'Made to Order',     desc: 'Nothing sits under a heat lamp. Your burger is built the moment you order it.'             },
  { title: 'Community Roots',   desc: "Started as a food truck in 2018, we've stayed local, stayed real, and stayed hungry."     },
];

export default function About() {
  const navigate = useNavigate();
  const heroBg   = useImageSrc(IMG_ABOUT_HERO, FALLBACK_ABOUT_HERO);
  const ringImg  = useImageSrc(IMG_ABOUT_RING,  FALLBACK_ABOUT_RING);
  const img1     = useImageSrc(IMG_SLIDER_1,    FALLBACK_SLIDER_1);
  const img2     = useImageSrc(IMG_SLIDER_2,    FALLBACK_SLIDER_2);

  return (
    <div className={styles.page}>

      {/* ── Hero ── */}
      <section className={styles.hero} style={{ backgroundImage: `url(${heroBg})` }}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={styles.heroTag}>Flipping the Best</p>
          <h1 className={styles.heroTitle}>BURGER</h1>
          <p className={styles.heroSub}>in the town</p>
          <p className={styles.heroDesc}>
            Bold flavors, premium ingredients, and a passion for the perfect stack.
            Every burger tells a story — come taste ours.
          </p>
          <button onClick={() => navigate('/menu')} className={styles.heroBtn}>Order Now</button>
        </div>
      </section>

      {/* ── Features Ring ── */}
      <section className={styles.features}>
        <div className={styles.featureCol}>
          {features.slice(0, 3).map((f) => (
            <div key={f.title} className={`${styles.featureItem} ${styles.featureRight}`}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.burgerRing}>
          <div className={styles.ringOuter}>
            <div className={styles.ringInner}>
              <img src={ringImg} alt="Signature Burger" className={styles.ringImg} />
            </div>
          </div>
        </div>

        <div className={styles.featureCol}>
          {features.slice(3).map((f) => (
            <div key={f.title} className={`${styles.featureItem} ${styles.featureLeft}`}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story ── */}
      <section className={styles.story}>
        <div className={styles.storyText}>
          <p className={styles.sectionTag}>Our Story</p>
          <h2>Born From a Love<br />of Great Food</h2>
          <p>
            BurgerStack started in 2018 as a small food truck in Austin, TX. Our founder Marcus Webb
            believed a great burger wasn't just about the patty — it was about every single layer.
            From the bun to the sauce, every detail matters.
          </p>
          <p>
            Today we serve hundreds of customers daily, but the philosophy hasn't changed: real
            ingredients, real care, real flavor. No shortcuts. Ever.
          </p>
          <button onClick={() => navigate('/menu')} className={styles.storyBtn}>See Our Menu →</button>
        </div>
        <div className={styles.storyImgGrid}>
          <img src={img1} alt="Burgers" className={`${styles.storyImg} ${styles.storyImgTall}`} />
          <img src={img2} alt="Burger" className={styles.storyImg} />
          <div className={styles.storyBadge}>
            <span className={styles.badgeYear}>2018</span>
            <span className={styles.badgeLabel}>Est. Austin TX</span>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className={styles.stats}>
        {[
          { icon: '⭐', value: '4.9/5',  label: 'Customer Rating' },
          { icon: '🍔', value: '10K+',   label: 'Burgers Served'  },
          { icon: '👨‍🍳', value: '12',    label: 'Expert Chefs'    },
          { icon: '📍', value: '3',      label: 'Locations'       },
        ].map((s) => (
          <div key={s.label} className={styles.statCard}>
            <span className={styles.statIcon}>{s.icon}</span>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </section>

    </div>
  );
}
