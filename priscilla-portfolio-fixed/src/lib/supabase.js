const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const TOKEN_KEY = 'pe_portfolio_access_token';
const REFRESH_KEY = 'pe_portfolio_refresh_token';

export const isSupabaseConfigured = Boolean(URL && KEY);
export const getToken = () => sessionStorage.getItem(TOKEN_KEY);
export const setSession = (data) => {
  if (data?.access_token) sessionStorage.setItem(TOKEN_KEY, data.access_token);
  if (data?.refresh_token) sessionStorage.setItem(REFRESH_KEY, data.refresh_token);
};
export const clearSession = () => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_KEY);
};

async function request(path, options = {}, authenticated = false) {
  if (!isSupabaseConfigured) throw new Error('Supabase is not configured. Add your project URL and anon key to .env.local.');
  const token = authenticated ? getToken() : null;
  const response = await fetch(`${URL}${path}`, {
    ...options,
    headers: {
      apikey: KEY,
      Authorization: `Bearer ${token || KEY}`,
      ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  const raw = await response.text();
  const data = raw ? (() => { try { return JSON.parse(raw); } catch { return raw; } })() : null;
  if (!response.ok) throw new Error(data?.message || data?.msg || data?.error_description || data?.error || `Request failed (${response.status})`);
  return data;
}

export async function signIn(email, password) {
  const data = await request('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) });
  setSession(data);
  return data.user;
}
export async function signOut() { try { await request('/auth/v1/logout', { method: 'POST' }, true); } finally { clearSession(); } }
export async function getUser() { return request('/auth/v1/user', {}, true); }
export async function listProjects() { return request('/rest/v1/projects?select=*&order=sort_order.asc,created_at.desc'); }
export async function saveProject(project) {
  const editing = Boolean(project.id);
  return request(`/rest/v1/projects${editing ? `?id=eq.${project.id}` : ''}`, {
    method: editing ? 'PATCH' : 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify(project),
  }, true);
}
export async function deleteProject(id) { return request(`/rest/v1/projects?id=eq.${id}`, { method: 'DELETE' }, true); }
export async function getSettings() {
  const rows = await request('/rest/v1/portfolio_settings?select=*&limit=1');
  return rows?.[0] || null;
}
export async function saveSettings(settings) {
  const existing = await getSettings();
  if (existing?.id) return request(`/rest/v1/portfolio_settings?id=eq.${existing.id}`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify(settings) }, true);
  return request('/rest/v1/portfolio_settings', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(settings) }, true);
}
export async function uploadAsset(file) {
  const safeName = file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]/g, '-');
  const path = `${crypto.randomUUID()}-${safeName}`;
  await request(`/storage/v1/object/portfolio-media/${path}`, {
    method: 'POST', body: file,
    headers: { 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false' },
  }, true);
  return `${URL}/storage/v1/object/public/portfolio-media/${path}`;
}
