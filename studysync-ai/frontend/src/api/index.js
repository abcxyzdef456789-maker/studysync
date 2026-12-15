// frontend/src/api/index.js
// Simple wrapper for HTTP requests to the StudySync AI backend.
// All API endpoints are prefixed with the FastAPI base URL.
// The function returns the parsed JSON response (or throws on error).

const BASE_URL = 'http://localhost:8000/api';

/**
 * Perform a request to the backend API.
 * @param {string} endpoint - Endpoint path beginning with '/', e.g. '/auth/register'.
 * @param {RequestInit} options - Fetch options (method, headers, body, etc.).
 * @returns {Promise<any>} Parsed JSON response.
 */
export async function fetchFromApi(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...(options.headers || {}),
    },
  });

  const data = await response.json();
  if (!response.ok) {
    // Backend may include a `message` field for errors.
    const errMsg = data?.message || `Request failed with status ${response.status}`;
    throw new Error(errMsg);
  }
  return data;
}

