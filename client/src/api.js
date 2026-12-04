const BASE = import.meta.env.VITE_API_BASE || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const error = new Error((data && data.error) || 'Request failed');
    error.status = res.status;
    error.details = data && data.errors ? data.errors : null;
    throw error;
  }
  return data;
}

export function fetchProducts(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') qs.set(key, value);
  });
  const query = qs.toString();
  return request(`/products${query ? `?${query}` : ''}`);
}

export const fetchProduct = (id) => request(`/products/${encodeURIComponent(id)}`);
export const fetchRelated = (id) => request(`/products/${encodeURIComponent(id)}/related`);
export const fetchOrder = (id) => request(`/orders/${encodeURIComponent(id)}`);

export const createOrder = (payload) =>
  request('/orders', { method: 'POST', body: JSON.stringify(payload) });

export const subscribe = (email) =>
  request('/subscribers', { method: 'POST', body: JSON.stringify({ email }) });

export const fetchWishlist = (user) =>
  request(`/wishlist?user=${encodeURIComponent(user)}`);

export const saveWishlistItem = (user, productId) =>
  request('/wishlist', { method: 'POST', body: JSON.stringify({ user, productId }) });

export const deleteWishlistItem = (user, productId) =>
  request(`/wishlist?user=${encodeURIComponent(user)}&productId=${encodeURIComponent(productId)}`, {
    method: 'DELETE',
  });
