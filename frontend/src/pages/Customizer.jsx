import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import styles from './Customizer.module.css';

const INGREDIENTS = [
  { name: 'Extra Patty',     price: 3.00, category: 'Patty' },
  { name: 'Veggie Patty',    price: 2.50, category: 'Patty' },
  { name: 'Extra Cheese',    price: 0.75, category: 'Cheese' },
  { name: 'Pepper Jack',     price: 0.75, category: 'Cheese' },
  { name: 'Swiss Cheese',    price: 0.75, category: 'Cheese' },
  { name: 'Crispy Bacon',    price: 1.50, category: 'Extras' },
  { name: 'Caramelized Onions', price: 0.75, category: 'Extras' },
  { name: 'Jalapeños',       price: 0.50, category: 'Extras' },
  { name: 'Avocado',         price: 1.25, category: 'Extras' },
  { name: 'Fried Egg',       price: 1.00, category: 'Extras' },
  { name: 'Lettuce',         price: 0.25, category: 'Veggies' },
  { name: 'Tomato',          price: 0.25, category: 'Veggies' },
  { name: 'Pickles',         price: 0.25, category: 'Veggies' },
  { name: 'Red Onion',       price: 0.25, category: 'Veggies' },
  { name: 'BBQ Sauce',       price: 0.50, category: 'Sauces' },
  { name: 'Sriracha Mayo',   price: 0.50, category: 'Sauces' },
  { name: 'Garlic Aioli',    price: 0.50, category: 'Sauces' },
];

const CATEGORIES = ['Patty', 'Cheese', 'Extras', 'Veggies', 'Sauces'];

export default function Customizer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [burger, setBurger] = useState(null);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((res) => setBurger(res.data))
      .catch(() => navigate('/menu'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const toggle = (ingredient) => {
    setSelected((prev) =>
      prev.find((i) => i.name === ingredient.name)
        ? prev.filter((i) => i.name !== ingredient.name)
        : [...prev, ingredient]
    );
  };

  const isSelected = (name) => selected.some((i) => i.name === name);

  const ingredientTotal = selected.reduce((sum, i) => sum + i.price, 0);
  const totalPrice = burger ? burger.basePrice + ingredientTotal : 0;

  const handleAddToCart = () => {
    addItem({
      cartId: `${burger._id}-${Date.now()}`,
      productId: burger._id,
      name: burger.name,
      basePrice: burger.basePrice,
      ingredients: selected,
      quantity: 1,
    });
    navigate('/cart');
  };

  if (loading) return <p className={styles.status}>Loading...</p>;
  if (!burger) return null;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Customize Your <span>{burger.name}</span></h1>
        <p>Base price: ₹{burger.basePrice.toFixed(2)}</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.ingredients}>
          {CATEGORIES.map((cat) => (
            <div key={cat} className={styles.category}>
              <h3 className={styles.catTitle}>{cat}</h3>
              <div className={styles.chips}>
                {INGREDIENTS.filter((i) => i.category === cat).map((ing) => (
                  <button
                    key={ing.name}
                    onClick={() => toggle(ing)}
                    className={`${styles.chip} ${isSelected(ing.name) ? styles.active : ''}`}
                  >
                    {ing.name}
                    <span className={styles.chipPrice}>+₹{ing.price.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2>Your Stack</h2>
          <div className={styles.summaryBase}>
            <span>{burger.name}</span>
            <span>₹{burger.basePrice.toFixed(2)}</span>
          </div>

          {selected.length === 0 && (
            <p className={styles.emptyNote}>No extras added yet.</p>
          )}

          {selected.map((ing) => (
            <div key={ing.name} className={styles.summaryRow}>
              <span>+ {ing.name}</span>
              <span>+₹{ing.price.toFixed(2)}</span>
            </div>
          ))}

          <div className={styles.divider} />
          <div className={styles.total}>
            <span>Total</span>
            <span className={styles.totalPrice}>₹{totalPrice.toFixed(2)}</span>
          </div>

          <button onClick={handleAddToCart} className={styles.addBtn}>
            Add to Cart — ₹{totalPrice.toFixed(2)}
          </button>
          <button onClick={() => navigate('/menu')} className={styles.backBtn}>
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
}
