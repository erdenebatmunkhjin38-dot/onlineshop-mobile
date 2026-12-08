import type { ApiErrorBody } from '../api/types';
import { API_BASE_URL, API_ORIGIN, REQUEST_TIMEOUT_MS } from '../config';
 
/** Backend `/uploads/...` гэх харьцангуй хаяг өгвөл API-ийн хаягийг урд нь залгана. */
export function imageUri(url: string | null | undefined) {
  if (!url) {
    return undefined;
  }
  return url.startsWith('/') ? `${API_ORIGIN}${url}` : url;
}
 
/** API-ийн алдаа: HTTP статус болон талбар бүрийн алдаа. */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
 
type Query = Record<string, string | number | boolean | undefined | null>;
 
type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  query?: Query;
};
 
/** API дуудах нэгдсэн функц. Лаб 11-д токен ба refresh нэмэгдэнэ. */
export async function request<T>(
  path: string,
  { method = 'GET', body, query }: RequestOptions = {},
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
 
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
 
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}${toQueryString(query)}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch {
    throw new ApiError(`Сервертэй холбогдож чадсангүй (${API_ORIGIN})`, 0);
  } finally {
    clearTimeout(timeout);
  }
 
  const text = await response.text();
  const isJson = response.headers.get('Content-Type')?.includes('json');
  const json = text && isJson ? JSON.parse(text) : null;
 
  if (!response.ok) {
    const error = json as Partial<ApiErrorBody> | null;
    throw new ApiError(
      error?.message ?? `Серверийн алдаа (${response.status})`,
      response.status,
      error?.fieldErrors ?? {},
    );
  }
  return json as T; // 204 No Content → null
}
 
function toQueryString(query?: Query) {
  if (!query) {
    return '';
  }
  const params = Object.entries(query)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  return params.length ? `?${params.join('&')}` : '';
}
