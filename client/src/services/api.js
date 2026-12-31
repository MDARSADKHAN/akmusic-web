const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload.error || `Request failed (${res.status})`);
  }
  return payload;
}

export function fetchHealth() {
  return request('/health');
}

export function fetchServices(category = 'all') {
  const qs = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
  return request(`/services${qs}`);
}

export function fetchClasses() {
  return request('/classes');
}

export function fetchEnquiries() {
  return request('/enquiries');
}

export function submitEnquiry(data) {
  return request('/enquiries', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateEnquiryStatus(id, status) {
  return request(`/enquiries/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function deleteEnquiry(id) {
  return request(`/enquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
