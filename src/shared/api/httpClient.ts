const BASE_URL: string | undefined = import.meta.env.VITE_TMDB_URL;
const TOKEN: string | undefined = import.meta.env.VITE_TMDB_TOKEN;
const API_KEY: string | undefined = import.meta.env.VITE_TMDB_API_KEY;

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

type Params = Record<string, string | number | undefined>;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'DELETE';
  params?: Params;
  body?: unknown;
  auth?: 'bearer' | 'apiKey';
  signal?: AbortSignal;
}

export async function request<T>(
  path: string,
  { method = 'GET', params, body, auth = 'bearer', signal }: RequestOptions = {},
): Promise<T> {
  if (!BASE_URL) {
    throw new Error('VITE_TMDB_URL не задано. Перевір .env');
  }

  const headers: Record<string, string> = { Accept: 'application/json' };
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== '') query.set(key, String(value));
  }

  if (auth === 'bearer') {
    if (!TOKEN) throw new Error('VITE_TMDB_TOKEN не задано. Перевір .env');
    headers.Authorization = `Bearer ${TOKEN}`;
  } else {
    if (!API_KEY) throw new Error('VITE_TMDB_API_KEY не задано. Перевір .env');
    query.set('api_key', API_KEY);
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json;charset=utf-8';
  }

  const qs = query.toString();
  const response = await fetch(`${BASE_URL}${path}${qs ? `?${qs}` : ''}`, {
    method,
    signal,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new HttpError(response.status, `Помилка сервера (${response.status})`);
  }
  return (await response.json()) as T;
}