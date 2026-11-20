import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { BagItem, Order, Address, User } from '@/types';

interface StoreState {
  // auth
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;

  // wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // bag
  bag: BagItem[];
  addToBag: (productId: string, size: string, quantity?: number) => void;
  updateQty: (productId: string, size: string, quantity: number) => void;
  removeFromBag: (productId: string, size: string) => void;
  clearBag: () => void;
  bagCount: number;

  // recently viewed
  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;

  // orders
  orders: Order[];
  addOrder: (order: Order) => void;

  // addresses
  addresses: Address[];
  addAddress: (a: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, a: Partial<Address>) => void;
  removeAddress: (id: string) => void;
}

const StoreContext = createContext<StoreState | null>(null);

function usePersistentState<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [key, state]);
  return [state, setState];
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = usePersistentState<User | null>('myntra_user', null);
  const [wishlist, setWishlist] = usePersistentState<string[]>('myntra_wishlist', []);
  const [bag, setBag] = usePersistentState<BagItem[]>('myntra_bag', []);
  const [recentlyViewed, setRecentlyViewed] = usePersistentState<string[]>('myntra_recent', []);
  const [orders, setOrders] = usePersistentState<Order[]>('myntra_orders', []);
  const [addresses, setAddresses] = usePersistentState<Address[]>('myntra_addresses', []);

  const login = useCallback((email: string, name?: string) => {
    const derivedName = name ?? email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    setUser({ id: 'u_' + btoa(email).slice(0, 8), name: derivedName, email });
  }, [setUser]);

  const logout = useCallback(() => setUser(null), [setUser]);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((w) => (w.includes(productId) ? w.filter((id) => id !== productId) : [productId, ...w]));
  }, [setWishlist]);

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const addToBag = useCallback((productId: string, size: string, quantity = 1) => {
    setBag((b) => {
      const idx = b.findIndex((i) => i.productId === productId && i.size === size);
      if (idx >= 0) {
        const next = [...b];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...b, { productId, size, quantity, addedAt: Date.now() }];
    });
  }, [setBag]);

  const updateQty = useCallback((productId: string, size: string, quantity: number) => {
    setBag((b) =>
      quantity <= 0
        ? b.filter((i) => !(i.productId === productId && i.size === size))
        : b.map((i) => (i.productId === productId && i.size === size ? { ...i, quantity } : i)),
    );
  }, [setBag]);

  const removeFromBag = useCallback((productId: string, size: string) => {
    setBag((b) => b.filter((i) => !(i.productId === productId && i.size === size)));
  }, [setBag]);

  const clearBag = useCallback(() => setBag([]), [setBag]);

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((r) => {
      if (r[0] === productId) return r;
      return [productId, ...r.filter((id) => id !== productId)].slice(0, 12);
    });
  }, [setRecentlyViewed]);

  const addOrder = useCallback((order: Order) => setOrders((o) => [order, ...o]), [setOrders]);

  const addAddress = useCallback((a: Omit<Address, 'id'>) => {
    setAddresses((list) => {
      const id = 'addr_' + Date.now();
      const next = a.isDefault ? list.map((x) => ({ ...x, isDefault: false })) : list;
      return [...next, { ...a, id }];
    });
  }, [setAddresses]);

  const updateAddress = useCallback((id: string, patch: Partial<Address>) => {
    setAddresses((list) =>
      list.map((x) => (x.id === id ? { ...x, ...patch } : patch.isDefault ? { ...x, isDefault: false } : x)),
    );
  }, [setAddresses]);

  const removeAddress = useCallback((id: string) => {
    setAddresses((list) => list.filter((x) => x.id !== id));
  }, [setAddresses]);

  const bagCount = bag.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        user, login, logout,
        wishlist, toggleWishlist, isWishlisted,
        bag, addToBag, updateQty, removeFromBag, clearBag, bagCount,
        recentlyViewed, addRecentlyViewed,
        orders, addOrder,
        addresses, addAddress, updateAddress, removeAddress,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
