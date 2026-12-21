import { useState, useEffect, useCallback } from 'react';

const CART_STORAGE_KEY = 'drevaia-cart';

export interface CartItem {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  image?: string;
  slug: string;
  type: 'book';
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    typeof item.title === 'string' &&
    typeof item.description === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.currency === 'string' &&
    /^[a-zA-Z]{3}$/.test(item.currency) &&
    (item.image === undefined || typeof item.image === 'string') &&
    typeof item.slug === 'string' &&
    item.slug.trim().length > 0 &&
    item.type === 'book'
  );
}

function readCart(): CartItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const saved = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    // Discard malformed or duplicate records instead of allowing corrupted
    // browser storage to break the storefront.
    const seen = new Set<string>();
    return parsed.filter((value): value is CartItem => {
      if (!isCartItem(value) || seen.has(value.id)) return false;
      seen.add(value.id);
      return true;
    });
  } catch {
    return [];
  }
}

function persistCart(cartItems: CartItem[]): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  } catch {
    // Storage can be unavailable or full. Keep the in-memory cart usable.
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(readCart);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const saveCart = useCallback((cartItems: CartItem[]) => {
    persistCart(cartItems);
    setItems(cartItems);
  }, []);

  const addItem = useCallback((item: CartItem) => {
    if (!isCartItem(item)) return false;

    let added = false;
    setItems((currentItems) => {
      if (currentItems.some((current) => current.id === item.id)) {
        return currentItems;
      }

      const nextItems = [...currentItems, item];
      persistCart(nextItems);
      added = true;
      return nextItems;
    });
    return added;
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((currentItems) => {
      const nextItems = currentItems.filter((item) => item.id !== id);
      persistCart(nextItems);
      return nextItems;
    });
  }, []);

  const clearCart = useCallback(() => {
    saveCart([]);
  }, [saveCart]);

  const getTotal = useCallback(() => {
    return items.reduce((total, item) => total + item.price, 0);
  }, [items]);

  const getItemCount = useCallback(() => items.length, [items]);

  const isInCart = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items],
  );

  return {
    items,
    isHydrated,
    addItem,
    removeItem,
    clearCart,
    getTotal,
    getItemCount,
    isInCart,
  };
}
