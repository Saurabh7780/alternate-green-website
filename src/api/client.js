/**
 * Alternate Green Public REST API Client
 * Configurable via VITE_API_BASE_URL with safe same-origin production default.
 * Manages JSON & multipart envelopes, query string serialization, and error propagation.
 */

const RAW_BASE_URL = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL
  ? import.meta.env.VITE_API_BASE_URL
  : '';

export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status = 500, code = 'API_ERROR', details = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.fields = details?.fields || {};
  }
}

/**
 * Format relative endpoint into complete API URL.
 */
function buildUrl(endpoint, queryParams = {}) {
  let path = endpoint.startsWith('/') ? endpoint : `/api/v1/${endpoint}`;
  if (!path.startsWith('/api/v1') && !path.startsWith('http')) {
    path = `/api/v1/${path.replace(/^\/+/, '')}`;
  }

  const base = API_BASE_URL || '';
  const url = new URL(`${base}${path}`, typeof window !== 'undefined' ? window.location.origin : 'http://localhost');

  Object.entries(queryParams).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      url.searchParams.append(key, String(val));
    }
  });

  // Return pathname + search if same origin, or full href if custom base URL
  if (!API_BASE_URL) {
    return `${url.pathname}${url.search}`;
  }
  return url.toString();
}

/**
 * Central request executor with envelope decoding.
 */
async function request(endpoint, options = {}, queryParams = {}) {
  const url = buildUrl(endpoint, queryParams);
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

  const headers = {
    Accept: 'application/json',
    ...(options.headers || {}),
  };

  let body = options.body;
  if (!isFormData && body && typeof body === 'object') {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }

  const fetchOptions = {
    ...options,
    method: (options.method || 'GET').toUpperCase(),
    headers,
    body,
  };

  try {
    const res = await fetch(url, fetchOptions);
    const contentType = res.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    let payload = null;
    if (isJson) {
      payload = await res.json();
    } else {
      const text = await res.text();
      try {
        payload = JSON.parse(text);
      } catch {
        payload = text;
      }
    }

    if (!res.ok) {
      const errInfo = payload && typeof payload === 'object' && payload.error ? payload.error : {};
      const errMsg = errInfo.message || payload?.message || `Request failed with status ${res.status}`;
      const errCode = errInfo.code || payload?.code || 'HTTP_ERROR';
      const errDetails = errInfo.details || errInfo;
      throw new ApiError(errMsg, res.status, errCode, errDetails);
    }

    // Success response: Alternate Green backend envelope: { success: true, data: ..., meta: ... }
    if (payload && typeof payload === 'object' && 'data' in payload) {
      return payload;
    }

    return { success: true, data: payload };
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    // Network failure, offline, CORS, or DNS error
    throw new ApiError(err.message || 'Network connection error', 0, 'NETWORK_ERROR');
  }
}

export const apiClient = {
  get(endpoint, queryParams = {}, options = {}) {
    return request(endpoint, { ...options, method: 'GET' }, queryParams);
  },

  post(endpoint, body = {}, options = {}, queryParams = {}) {
    return request(endpoint, { ...options, method: 'POST', body }, queryParams);
  },

  put(endpoint, body = {}, options = {}, queryParams = {}) {
    return request(endpoint, { ...options, method: 'PUT', body }, queryParams);
  },

  delete(endpoint, options = {}, queryParams = {}) {
    return request(endpoint, { ...options, method: 'DELETE' }, queryParams);
  },
};

export default apiClient;
