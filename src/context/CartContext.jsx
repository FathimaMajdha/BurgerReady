import { createContext, useContext, useEffect, useState } from "react";
import { MENU } from "../data/menu";

const CartContext = createContext(null);
const STORAGE_KEY = "burgerready_cart";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setCartItems(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  const addToCart = (id) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id, qty) => {
    setCartItems((prev) => {
      if (qty <= 0) return prev.filter((i) => i.id !== id);
      return prev.map((i) => (i.id === id ? { ...i, qty } : i));
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const subtotal = cartItems.reduce((sum, ci) => {
    const item = MENU.find((m) => m.id === ci.id);
    return item ? sum + item.price * ci.qty : sum;
  }, 0);

  const detailedCart = cartItems
    .map((ci) => {
      const item = MENU.find((m) => m.id === ci.id);
      if (!item) return null;
      return { ...ci, item, total: item.price * ci.qty };
    })
    .filter(Boolean);

  return (
    <CartContext.Provider
      value={{
        cartItems: detailedCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}