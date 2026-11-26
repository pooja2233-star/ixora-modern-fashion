import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/client';
import { FALLBACK_PRODUCTS } from '../data/products';

const StoreContext = createContext(null);

const getSessionId = () => {
  let sid = localStorage.getItem('ixora_session_id');
  if (!sid) {
    sid = 'sess_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('ixora_session_id', sid);
  }
  return sid;
};

const readLocal = (key, fallback) => {
  try {
    const raw = localStorage.getItem('ixora_' + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [productsLoading, setProductsLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState({ connected: false, mongodb: 'unknown' });
  const [cart, setCart] = useState(() => readLocal('cart', []));
  const [cartOpen, setCartOpen] = useState(false);
  const [profile, setProfile] = useState(() =>
    readLocal('profile', { name: '', email: '', mobile: '', address: '' })
  );
  const [orders, setOrders] = useState(() => readLocal('orders', []));
  const [toastMsg, setToastMsg] = useState('');

  const sessionId = getSessionId();

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((curr) => (curr === msg ? '' : curr)), 2400);
  };

  useEffect(() => {
    localStorage.setItem('ixora_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ixora_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('ixora_orders', JSON.stringify(orders));
  }, [orders]);

  // Load products & backend health
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [health, prodRes] = await Promise.all([api.health(), api.getProducts()]);
        if (!active) return;
        setApiStatus({ connected: true, mongodb: health.mongodb || 'disconnected' });
        if (Array.isArray(prodRes.products) && prodRes.products.length > 0) {
          setProducts(prodRes.products);
        }
      } catch {
        if (!active) return;
        setApiStatus({ connected: false, mongodb: 'disconnected' });
      } finally {
        if (active) setProductsLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Load saved orders from MongoDB when profile email is present and DB is connected
  useEffect(() => {
    if (!apiStatus.connected || apiStatus.mongodb !== 'connected' || !profile.email) return;
    api
      .getOrders(profile.email)
      .then((res) => {
        if (Array.isArray(res.orders)) setOrders(res.orders);
      })
      .catch(() => {});
  }, [apiStatus.connected, apiStatus.mongodb, profile.email]);

  const addToCart = (product, size) => {
    const pid = product.productId || product.id;
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === pid && i.size === size);
      const next =
        idx >= 0
          ? prev.map((i, k) => (k === idx ? { ...i, qty: i.qty + 1 } : i))
          : [...prev, { productId: pid, size, qty: 1 }];
      if (apiStatus.connected && apiStatus.mongodb === 'connected') {
        api.saveCart(sessionId, next).catch(() => {});
      }
      return next;
    });
    setCartOpen(true);
    showToast(`${product.name} added to cart`);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) => {
      const next = prev
        .map((i, k) => (k === idx ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0);
      if (apiStatus.connected && apiStatus.mongodb === 'connected') {
        api.saveCart(sessionId, next).catch(() => {});
      }
      return next;
    });
  };

  const removeCartItem = (idx) => {
    setCart((prev) => {
      const next = prev.filter((_, k) => k !== idx);
      if (apiStatus.connected && apiStatus.mongodb === 'connected') {
        api.saveCart(sessionId, next).catch(() => {});
      }
      return next;
    });
  };

  const saveCustomerProfile = async (cleanProfile) => {
    setProfile(cleanProfile);
    if (apiStatus.connected && apiStatus.mongodb === 'connected') {
      const res = await api.saveProfile(cleanProfile);
      return { savedTo: 'mongodb', customer: res.customer };
    }
    return { savedTo: 'localStorage', customer: cleanProfile };
  };

  const placeOrder = async ({ name, email, mobile, address, paymentMethod }) => {
    const cleanProfile = { name, email, mobile, address };
    setProfile(cleanProfile);

    if (apiStatus.connected && apiStatus.mongodb === 'connected') {
      const res = await api.checkout({
        ...cleanProfile,
        paymentMethod,
        sessionId,
        items: cart,
      });
      setOrders((prev) => [res.order, ...prev]);
      setCart([]);
      return res;
    }

    // Local fallback when MongoDB is not yet connected
    const items = cart.map((i) => {
      const p = products.find((x) => (x.productId || x.id) === i.productId);
      return {
        productId: i.productId,
        name: p?.name || i.productId,
        size: i.size,
        qty: i.qty,
        price: p?.price || 0,
      };
    });
    const order = {
      orderNo: 'IX' + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(),
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on delivery' ? 'pending_cod' : 'demo_unprocessed',
      address,
      items,
      total: items.reduce((sum, i) => sum + i.price * i.qty, 0),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return { order, savedTo: 'localStorage' };
  };

  const clearAllData = () => {
    ['cart', 'orders', 'profile'].forEach((k) => localStorage.removeItem('ixora_' + k));
    setCart([]);
    setOrders([]);
    setProfile({ name: '', email: '', mobile: '', address: '' });
    showToast('Saved data cleared');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        productsLoading,
        apiStatus,
        cart,
        cartCount,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeCartItem,
        profile,
        saveCustomerProfile,
        orders,
        placeOrder,
        clearAllData,
        toastMsg,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
