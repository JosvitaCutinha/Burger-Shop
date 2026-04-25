import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../api/axios';
import styles from './Cart.module.css';

export default function Cart() {
  const { cart, total, removeItem, updateQty, clearCart } = useCart();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCheckout = async () => {
    setPlacing(true);
    try {
      const items = cart.map((item) => ({
        productId: item.productId,
        name: item.name,
        basePrice: item.basePrice,
        ingredients: item.ingredients,
        quantity: item.quantity,
        itemTotal: (item.basePrice + item.ingredients.reduce((s, i) => s + i.price, 0)) * item.quantity,
      }));
      await api.post('/orders', { items, totalPrice: total });
      clearCart();
      setSuccess(true);
    } catch {
      alert('Checkout failed. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  if (success) {
    return (
      <div className={styles.success}>
        <span>🎉</span>
        <h2>Order Placed!</h2>
        <p>Your burgers are being stacked. We'll have them ready soon.</p>
        <button onClick={() => navigate('/menu')} className={styles.continueBtn}>
          Order More
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <span>🛒</span>
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/menu')} className={styles.continueBtn}>
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Your Cart</h1>
      </div>

      <div className={styles.layout}>
        <div className={styles.items}>
          {cart.map((item) => {
            const ingredientTotal = item.ingredients.reduce((s, i) => s + i.price, 0);
            const itemPrice = (item.basePrice + ingredientTotal) * item.quantity;
            return (
              <div key={item.cartId} className={styles.item}>
                <div className={styles.itemInfo}>
                  <h3>{item.name}</h3>
                  {item.ingredients.length > 0 && (
                    <p className={styles.extras}>
                      + {item.ingredients.map((i) => i.name).join(', ')}
                    </p>
                  )}
                  <p className={styles.unitPrice}>
                    ₹{(item.basePrice + ingredientTotal).toFixed(2)} each
                  </p>
                </div>
                <div className={styles.itemControls}>
                  <div className={styles.qty}>
                    <button onClick={() => updateQty(item.cartId, Math.max(1, item.quantity - 1))}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQty(item.cartId, item.quantity + 1)}>+</button>
                  </div>
                  <span className={styles.itemTotal}>₹{itemPrice.toFixed(2)}</span>
                  <button onClick={() => removeItem(item.cartId)} className={styles.removeBtn}>✕</button>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.summary}>
          <h2>Order Summary</h2>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Tax (8%)</span>
            <span>₹{(total * 0.08).toFixed(2)}</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.totalRow}>
            <span>Total</span>
            <span>₹{(total * 1.08).toFixed(2)}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={placing}
            className={styles.checkoutBtn}
          >
            {placing ? 'Placing Order...' : 'Checkout'}
          </button>
          <button onClick={() => navigate('/menu')} className={styles.backBtn}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
