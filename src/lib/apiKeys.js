/**
 * API Keys CRUD operations
 */

/**
 * Load all API keys
 * @returns {Promise<Array>} Array of API keys
 */
export async function loadKeys() {
  const response = await fetch('/api/keys');
  if (!response.ok) {
    throw new Error('Unable to fetch API keys');
  }
  return response.json();
}

/**
 * Create a new API key
 * @param {Object} payload - Key data
 * @param {string} payload.name - Key name
 * @param {string} payload.type - Key type (dev/prod)
 * @param {number} payload.usage - Usage percentage
 * @param {string} payload.key - API key value
 * @returns {Promise<Object>} Created API key
 */
export async function createKey(payload) {
  const response = await fetch('/api/keys', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || errorPayload.details || 'Unable to save API key');
  }

  return response.json();
}

/**
 * Update an existing API key
 * @param {string} id - Key ID
 * @param {Object} payload - Key data
 * @param {string} payload.name - Key name
 * @param {string} payload.type - Key type (dev/prod)
 * @param {number} payload.usage - Usage percentage
 * @param {string} payload.key - API key value
 * @returns {Promise<Object>} Updated API key
 */
export async function updateKey(id, payload) {
  const response = await fetch(`/api/keys/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || errorPayload.details || 'Unable to save API key');
  }

  return response.json();
}

/**
 * Delete an API key
 * @param {string} id - Key ID
 * @returns {Promise<void>}
 */
export async function deleteKey(id) {
  const response = await fetch(`/api/keys/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || errorPayload.details || 'Failed to delete API key');
  }
}

/**
 * Generate a random API key
 * @param {string} type - Key type (dev/prod)
 * @returns {string} Generated API key
 */
export function generateKey(type) {
  const random = Math.random().toString(16).slice(2, 14);
  return `tvly-${type}-${random}`;
}

