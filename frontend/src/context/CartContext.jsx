import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.find((i) => i.cartId === action.payload.cartId);
      if (exists) return state;
      return [...state, action.payload];
    }
    case 'REMOVE_ITEM':
      return state.filter((i) => i.cartId !== action.payload);
    case 'UPDATE_QTY':
      return state.map((i) =>
        i.cartId === action.payload.cartId ? { ...i, quantity: action.payload.quantity } : i
      );
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item });
  const removeItem = (cartId) => dispatch({ type: 'REMOVE_ITEM', payload: cartId });
  const updateQty = (cartId, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { cartId, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const total = cart.reduce((sum, item) => {
    const ingredientTotal = item.ingredients.reduce((s, ing) => s + ing.price, 0);
    return sum + (item.basePrice + ingredientTotal) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ cart, total, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
