/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MENGAL SALES — API CLIENT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

async function request<T = unknown>(
  endpoint: string,
  method: Method = 'GET',
  data?: unknown,
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {};
  if (data) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const config: RequestInit = {
    method,
    headers,
    credentials: 'include',
  };
  if (data) config.body = JSON.stringify(data);

  const res = await fetch(`${API_BASE}${endpoint}`, config);

  const json = await res.json();
  if (!res.ok) {
    const err = new Error(json.message || 'Something went wrong') as Error & {
      status: number;
      errors?: Record<string, string[]>;
    };
    err.status = res.status;
    err.errors = json.errors;
    throw err;
  }
  return json;
}

export const api = {
  get: <T = unknown>(endpoint: string, token?: string) =>
    request<T>(endpoint, 'GET', undefined, token),

  post: <T = unknown>(endpoint: string, data?: unknown, token?: string) =>
    request<T>(endpoint, 'POST', data, token),

  put: <T = unknown>(endpoint: string, data?: unknown, token?: string) =>
    request<T>(endpoint, 'PUT', data, token),

  patch: <T = unknown>(endpoint: string, data?: unknown, token?: string) =>
    request<T>(endpoint, 'PATCH', data, token),

  delete: <T = unknown>(endpoint: string, token?: string) =>
    request<T>(endpoint, 'DELETE', undefined, token),
};
