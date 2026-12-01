import { useEffect, useState, useCallback } from 'react';
import { StoreContext } from './useStore';

const CART_STORAGE_KEY = 'irinave_weavers_cart_v1';
const WISHLIST_STORAGE_KEY = 'irinave_weavers_wishlist_v1';
const ORDERS_STORAGE_KEY = 'irinave_weavers_orders_v1';
const PROFILE_STORAGE_KEY = 'irinave_weavers_profile_v2';

const DEFAULT_PROFILE = {
  fullName: 'Meera Nair',
  roleLabel: 'Irinav Weavers Member',
  email: 'meera.nair@example.com',
  location: 'Kannur, Kerala',
  memberSince: '2026',
  newsletterOptIn: true,
  craftUpdatesOptIn: true,
  isSignedIn: true,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_STORAGE_KEY, ['iw-mundu-01', 'iw-saree-01']));
  const [orders, setOrders] = useState(() => readStorage(ORDERS_STORAGE_KEY, []));
  const [profile, setProfile] = useState(() => readStorage(PROFILE_STORAGE_KEY, DEFAULT_PROFILE));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product, quantity = 1, openDrawer = true) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            imageKey: product.imageKey,
            weaveSpec: product.weaveSpec,
            quantity,
          },
        ];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      }
      showToast(`Added "${product.name}" to your cart`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: nextQty } : item))
    );
  }, []);

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      showToast('Removed item from cart');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId, productName = 'Textile') => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed "${productName}" from saved textiles`);
          return prev.filter((id) => id !== productId);
        } else {
          showToast(`Saved "${productName}" to your wishlist`);
          return [...prev, productId];
        }
      });
    },
    [showToast]
  );

  const recordOrderEnquiry = useCallback((orderPayload) => {
    const newOrder = {
      id: `IW-${String(Math.floor(100000 + Math.random() * 900000))}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Order Confirmed',
      ...orderPayload,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }, []);

  const updateProfile = useCallback(
    (updates, options = {}) => {
      setProfile((prev) => ({ ...prev, ...updates }));
      if (!options.silent) {
        showToast('Profile preferences updated');
      }
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        orders,
        recordOrderEnquiry,
        profile,
        updateProfile,
        toasts,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
