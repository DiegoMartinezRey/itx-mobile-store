const BASE = import.meta.env.VITE_API_URL ?? 'https://api.ejemplo.com';

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE}/api${path}`, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${path}`);
  return res.json();
}
