import { useEffect, useState } from 'react';
import api from '../api/axios';
import BurgerCard from '../components/BurgerCard';
import { FALLBACK_ABOUT_HERO, IMG_ABOUT_HERO } from '../assets/images';
import styles from './Menu.module.css';

function useImageSrc(local, fallback) {
  const [src, setSrc] = useState(local);
  useEffect(() => {
    const img = new Image();
    img.src = local;
    img.onerror = () => setSrc(fallback);
  }, [local, fallback]);
  return src;
}

export default function Menu() {
  const [burgers, setBurgers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const heroBg = useImageSrc(IMG_ABOUT_HERO, FALLBACK_ABOUT_HERO);

  useEffect(() => {
    api.get('/products')
      .then((res) => setBurgers(res.data))
      .catch(() => setError('Failed to load menu. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.header} style={{ backgroundImage: `url(${heroBg})` }}>
        <div className={styles.headerOverlay} />
        <div className={styles.headerContent}>
          <p className={styles.headerTag}>Flipping the Best</p>
          <h1 className={styles.headerTitle}>OUR MENU</h1>
          <p className={styles.headerSub}>Pick a burger or customize your own stack.</p>
        </div>
      </div>

      {loading && <p className={styles.status}>Loading menu...</p>}
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.grid}>
        {burgers.map((b, i) => <BurgerCard key={b._id} burger={b} index={i} />)}
      </div>
    </div>
  );
}
