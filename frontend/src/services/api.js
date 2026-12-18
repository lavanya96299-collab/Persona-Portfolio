const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

/**
 * Submits the contact form payload to the Express backend API.
 * @param {{ fullName: string, email: string, subject: string, message: string }} payload
 */
export async function sendContactMessage(payload) {
  const endpoint = `${API_BASE_URL}/api/contact`;

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      'Unable to reach the server right now. Please verify the backend is running and try again.'
    );
  }

  let result = null;
  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok) {
    const error = new Error(
      result?.message || `Request failed with status ${response.status}.`
    );
    error.fieldErrors = result?.errors || {};
    error.status = response.status;
    throw error;
  }

  return result;
}
