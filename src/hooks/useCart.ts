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

/**
 * Valida y normaliza un elemento del carrito. Devuelve null si no es utilizable.
 * `description` e `image` son opcionales (pueden venir null desde la base de datos).
 */
function normalizeCartItem(value: unknown): CartItem | null {
  if (!value || typeof value !== 'object') return null;

  const item = value as Record<string, unknown>;
  const validCore =
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    typeof item.title === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.currency === 'string' &&
    /^[a-zA-Z]{3}$/.test(item.currency) &&
    typeof item.slug === 'string' &&
    item.slug.trim().length > 0 &&
    item.type === 'book';

  if (!validCore) return null;

  return {
    id: item.id as string,
    title: item.title as string,
    description: typeof item.description === 'string' ? item.description : '',
    price: item.price as number,
    currency: item.currency as string,
    image: typeof item.image === 'string' ? item.image : undefined,
    slug: item.slug as string,
    type: 'book',
  };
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
    const result: CartItem[] = [];
    for (const value of parsed) {
      const item = normalizeCartItem(value);
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      result.push(item);
    }
    return result;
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

  const addItem = useCallback((candidate: CartItem) => {
    const item = normalizeCartItem(candidate);
    if (!item) return false;

    if (items.some((current) => current.id === item.id)) return false;

    saveCart([...items, item]);
    return true;
  }, [items, saveCart]);

  const removeItem = useCallback((id: string) => {
    saveCart(items.filter((item) => item.id !== id));
  }, [items, saveCart]);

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
