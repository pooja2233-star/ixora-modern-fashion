const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  baseUrl: API_BASE,
  health: () => request('/health'),
  getProducts: (params = '') => request(`/products${params}`),
  getProduct: (id) => request(`/products/${encodeURIComponent(id)}`),
  getCategories: () => request('/categories'),
  getProfile: (email) => request(`/customers/profile?email=${encodeURIComponent(email)}`),
  saveProfile: (payload) =>
    request('/customers/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  getCart: (sessionId) => request(`/cart/${encodeURIComponent(sessionId)}`),
  saveCart: (sessionId, items) =>
    request(`/cart/${encodeURIComponent(sessionId)}`, { method: 'PUT', body: JSON.stringify({ items }) }),
  getOrders: (email) =>
    request(`/orders${email ? `?email=${encodeURIComponent(email)}` : ''}`),
  checkout: (payload) =>
    request('/checkout', { method: 'POST', body: JSON.stringify(payload) }),
};
