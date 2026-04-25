import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './BurgerCard.module.css';

const FALLBACKS = [
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
  'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80',
  'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80',
  'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80',
];

export default function BurgerCard({ burger, index = 0 }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [imgSrc, setImgSrc] = useState(burger.image || FALLBACKS[index % FALLBACKS.length]);

  const quickAdd = () => {
    addItem({
      cartId: `${burger._id}-${Date.now()}`,
      productId: burger._id,
      name: burger.name,
      basePrice: burger.basePrice,
      ingredients: [],
      quantity: 1,
    });
  };

  return (
    <div className={styles.card}>
      <div className={styles.imgWrap}>
        <img
          src={imgSrc}
          alt={burger.name}
          className={styles.img}
          onError={() => setImgSrc(FALLBACKS[index % FALLBACKS.length])}
        />
        <div className={styles.imgOverlay} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{burger.name}</h3>
        <p className={styles.desc}>{burger.description}</p>
        <p className={styles.price}>₹{burger.basePrice.toFixed(2)}</p>
        <div className={styles.actions}>
          <button onClick={() => navigate(`/customize/${burger._id}`)} className={styles.customizeBtn}>
            Customize
          </button>
          <button onClick={quickAdd} className={styles.addBtn}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
