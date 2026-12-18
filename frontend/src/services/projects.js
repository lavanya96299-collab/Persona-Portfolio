const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export async function getProjects() {
  const response = await fetch(`${API_BASE_URL}/api/projects`);
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not load projects.');
  }

  return result.data;
}
