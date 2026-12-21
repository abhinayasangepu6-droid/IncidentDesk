const BASE = '/api/incidents';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = body.errors ? body.errors.join(', ') : body.message;
    throw new Error(detail || 'Something went wrong');
  }
  return body;
}

export const fetchIncidents = (params) => request(`${BASE}?${new URLSearchParams(params)}`);
export const fetchStats = () => request(`${BASE}/stats`);
export const createIncident = (data) => request(BASE, { method: 'POST', body: JSON.stringify(data) });
export const updateIncident = (id, data) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteIncident = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
