import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  metal?: string;
  size?: string;
  weight?: string;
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
    if (saved) {
      // Rescue: If the saved data is dangerously large (e.g., > 2MB), 
      // or if it's clearly corrupted with placeholder links, clear it.
      if (saved.length > 2000000 || saved.includes('/images/placeholder.jpg')) {
        console.warn('Cart data was too large or corrupted. Performing emergency reset.');
        localStorage.removeItem('soni_cart');
        return [];
      }
      return JSON.parse(saved);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('soni_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.warn('Failed to save cart to localStorage:', e);
    }
  }, [cartItems]);

  const resizeBase64Image = (base64Str: string, maxWidth = 200): Promise<string> => {
    return new Promise((resolve) => {
      if (!base64Str || !base64Str.startsWith('data:image')) {
        resolve(base64Str);
        return;
      }

      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); // 0.7 quality for small size
      };
      img.onerror = () => resolve(base64Str);
    });
  };

  const addToCart = useCallback(async (item: any) => {
    // Ensure we have a single image string to store in the cart
    let mainImage = item.image || (item.images && item.images.length > 0 ? item.images[0] : '/images/placeholder.jpg');
    
    // If it's a huge base64 image, resize it on the fly to save memory/storage
    if (mainImage.startsWith('data:image') && mainImage.length > 100000) {
      mainImage = await resizeBase64Image(mainImage);
    }

    // Strip heavy fields like the full 'images' array to keep the cart state lean
    const { images, ...rest } = item;
    const itemToStore = { ...rest, image: mainImage };
    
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
