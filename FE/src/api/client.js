const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function fetchJson(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || res.statusText);
  }
  return res.json();
}

export const api = {
  getItems: () => fetchJson('/items'),
  createItem: (item) => fetchJson('/items', { method: 'POST', body: JSON.stringify(item) }),
  deleteItem: (id) => fetchJson(`/items/${id}`, { method: 'DELETE' }),
  ask: (question) => fetchJson('/ask', { method: 'POST', body: JSON.stringify({ question }) }),
};
