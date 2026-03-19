import React, { createContext, useState, useContext, useEffect } from "react";
import api from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart({ items: [], totalPrice: 0 });
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/cart");
      setCart(data);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch cart");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      setError(null);
      const { data } = await api.post("/cart", { productId, quantity });
      setCart(data);
      return { success: true };
    } catch (error) {
      setError(error.response?.data?.message || "Failed to add to cart");
      return { success: false, error: error.response?.data?.message };
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      setError(null);
      const { data } = await api.put(`/cart/${itemId}`, { quantity });
      setCart(data);
      return { success: true };
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update cart");
      return { success: false, error: error.response?.data?.message };
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      setError(null);
      const { data } = await api.delete(`/cart/${itemId}`);
      setCart(data);
      return { success: true };
    } catch (error) {
      setError(error.response?.data?.message || "Failed to remove item");
      return { success: false, error: error.response?.data?.message };
    }
  };

  const clearCart = async () => {
    try {
      setError(null);
      await api.delete("/cart");
      setCart({ items: [], totalPrice: 0 });
      return { success: true };
    } catch (error) {
      setError(error.response?.data?.message || "Failed to clear cart");
      return { success: false, error: error.response?.data?.message };
    }
  };

  const cartCount = cart.items?.reduce((total, item) => total + item.quantity, 0) || 0;

  const value = {
    cart,
    loading,
    error,
    cartCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart: fetchCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
