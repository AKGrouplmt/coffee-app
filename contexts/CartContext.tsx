import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, CoffeeItem } from '@/types/coffee';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (coffee: CoffeeItem, size: string, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (coffee: CoffeeItem, size: string, quantity: number = 1) => {
    setCartItems(current => {
      const existingItemIndex = current.findIndex(
        item => item.coffee.id === coffee.id && item.size === size
      );

      if (existingItemIndex >= 0) {
        const updated = [...current];
        updated[existingItemIndex].quantity += quantity;
        updated[existingItemIndex].totalPrice = updated[existingItemIndex].quantity * coffee.price;
        return updated;
      }

      const newItem: CartItem = {
        id: `${coffee.id}-${size}`,
        coffee,
        quantity,
        size,
        totalPrice: coffee.price * quantity,
      };

      return [...current, newItem];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(current => current.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    setCartItems(current =>
      current.map(item =>
        item.id === id
          ? { ...item, quantity, totalPrice: item.coffee.price * quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.totalPrice, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getTotalItems,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}