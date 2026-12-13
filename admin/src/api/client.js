/**
 * Alternate Green Admin API Client
 * Centralized fetch wrapper managing credentials, CSRF token propagation,
 * envelope parsing, and unified error handling.
 */

let memoryCsrfToken = null;
try {
  memoryCsrfToken = localStorage.getItem('ag_csrf_token') || null;
} catch {
  // Ignore in environments where localStorage is restricted
}
let unauthCallback = null;

export function setCsrfToken(token) {
  memoryCsrfToken = token;
  try {
    if (token) {
      localStorage.setItem('ag_csrf_token', token);
    } else {
      localStorage.removeItem('ag_csrf_token');
    }
  } catch {
    // Ignore localStorage write error
  }
}

export function getCsrfToken() {
  return memoryCsrfToken;
}

export function onUnauthorized(callback) {
  unauthCallback = callback;
}

export class ApiError extends Error {
  constructor(message, status = 500, code = 'API_ERROR', fields = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

async function request(endpoint, options = {}) {
  let url = endpoint;
  if (!url.startsWith('/api/')) {
    url = url.startsWith('/') ? `/api/v1${url}` : `/api/v1/${url}`;
  }

  const headers = {
    Accept: 'application/json',
    ...(options.headers || {}),
  };

  const method = (options.method || 'GET').toUpperCase();

  // Attach CSRF token on mutating operations if available
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method) && memoryCsrfToken) {
    headers['X-CSRF-Token'] = memoryCsrfToken;
  }

  // Handle JSON vs FormData
  const isFormData = options.body instanceof FormData;
  if (!isFormData && options.body && typeof options.body === 'object') {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }

  const fetchOptions = {
    ...options,
    method,
    headers,
    credentials: 'include', // Guarantees session cookie transmission
  };

  let response;
  try {
    response = await fetch(url, fetchOptions);
  } catch (err) {
    throw new ApiError('Network connection failure. Please check backend status.', 0, 'NETWORK_ERROR');
  }

  // Intercept 401 Unauthenticated
  if (response.status === 401) {
    if (typeof unauthCallback === 'function' && !url.includes('/auth/login') && !url.includes('/auth/me')) {
      unauthCallback();
    }
  }

  let json = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      json = await response.json();
    } catch {
      json = null;
    }
  }

  if (!response.ok) {
    const errorData = json?.error || {};
    const code = errorData.code || `HTTP_${response.status}`;
    const message = errorData.message || (typeof json?.data === 'string' ? json.data : response.statusText);
    const fields = errorData.fields || {};
    throw new ApiError(message, response.status, code, fields);
  }

  return json;
}

export const api = {
  get: (endpoint, options = {}) => request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options = {}) => request(endpoint, { ...options, method: 'POST', body }),
  put: (endpoint, body, options = {}) => request(endpoint, { ...options, method: 'PUT', body }),
  patch: (endpoint, body, options = {}) => request(endpoint, { ...options, method: 'PATCH', body }),
  delete: (endpoint, options = {}) => request(endpoint, { ...options, method: 'DELETE' }),

  // File Upload Helper
  upload: (endpoint, formData, options = {}) => request(endpoint, {
    ...options,
    method: 'POST',
    body: formData,
  }),
};
