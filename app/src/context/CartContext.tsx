import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  metal?: string;
  size?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateItem: (id: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('soni_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    try {
      // Don't save huge base64 images to localStorage to prevent QuotaExceededError
      const safeCartItems = cartItems.map(item => {
        if (item.image && item.image.startsWith('data:image')) {
          return { ...item, image: '/images/placeholder.jpg' };
        }
        return item;
      });
      localStorage.setItem('soni_cart', JSON.stringify(safeCartItems));
    } catch (e) {
      console.warn('Failed to save cart to localStorage:', e);
    }
  }, [cartItems]);

  const addToCart = useCallback((item: any) => {
    // Strip heavy fields like 'images' array before adding to state
    const { images, ...itemToStore } = item;
    
    setCartItems(prev => {
      const existingItem = prev.find(i => i.id === itemToStore.id && i.metal === itemToStore.metal && i.size === itemToStore.size);
      if (existingItem) {
        return prev.map(i =>
          (i.id === itemToStore.id && i.metal === itemToStore.metal && i.size === itemToStore.size) ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...itemToStore, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const updateItem = useCallback((id: string, updates: Partial<CartItem>) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateItem,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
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
