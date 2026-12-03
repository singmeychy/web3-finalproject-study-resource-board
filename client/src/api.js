// Small fetch wrapper: always sends the session cookie and throws Error(message) on failure.
async function request(path, options = {}) {
  const res = await fetch(path, { credentials: 'include', ...options });
  let data = null;
  try {
    data = await res.json();
  } catch (_) {}
  if (!res.ok) {
    const err = new Error((data && data.error) || 'Request failed.');
    err.status = res.status;
    throw err;
  }
  return data;
}

const json = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export const api = {
  me: () => request('/api/auth/me'),
  register: (body) => request('/api/auth/register', json('POST', body)),
  login: (body) => request('/api/auth/login', json('POST', body)),
  logout: () => request('/api/auth/logout', { method: 'POST' }),

  categories: () => request('/api/resources/categories'),
  list: (q, category) => {
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (category) p.set('category', category);
    return request(`/api/resources?${p.toString()}`);
  },
  mine: () => request('/api/resources/mine'),
  get: (id) => request(`/api/resources/${id}`),
  // formData is used so the optional image can be sent as multipart
  create: (formData) => request('/api/resources', { method: 'POST', body: formData }),
  update: (id, formData) => request(`/api/resources/${id}`, { method: 'PUT', body: formData }),
  remove: (id) => request(`/api/resources/${id}`, { method: 'DELETE' }),
};
