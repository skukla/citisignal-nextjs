'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useAdobeCommerceCart } from '@/hooks/cart/useAdobeCommerceCart';
import type { CartContextValue } from './Cart.types';

const CartContext = createContext<CartContextValue | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const cartState = useAdobeCommerceCart();

  const value: CartContextValue = {
    items: cartState.items,
    isOpen: cartState.isOpen,
    itemCount: cartState.itemCount,
    subtotal: cartState.subtotal,
    isLoading: cartState.isLoading,

    addItem: cartState.addItem,
    updateQuantity: cartState.updateQuantity,
    removeItem: cartState.removeItem,
    clearCart: cartState.clearCart,

    openCart: () => cartState.setIsOpen(true),
    closeCart: cartState.closeCart,
    toggleCart: cartState.toggleCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}
