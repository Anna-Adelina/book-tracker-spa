const BASE_URL: string | undefined = import.meta.env.VITE_TMDB_URL;
const TOKEN: string | undefined = import.meta.env.VITE_TMDB_TOKEN;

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
  params?: Params;
  signal?: AbortSignal;
}

export async function request<T>(
  path: string,
  { params, signal }: RequestOptions = {},
): Promise<T> {
  if (!BASE_URL || !TOKEN) {
    throw new Error('VITE_TMDB_URL або VITE_TMDB_TOKEN не задано. Перевір .env');
  }

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== '') query.set(key, String(value));
  }
  const qs = query.toString();

  const response = await fetch(`${BASE_URL}${path}${qs ? `?${qs}` : ''}`, {
    signal,
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new HttpError(response.status, `Помилка сервера (${response.status})`);
  }
  return (await response.json()) as T;
}