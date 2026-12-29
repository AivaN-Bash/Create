import type { EntryFilterParams, WikiEntry, WikiEntryPayload } from '../types/wiki';

const DEFAULT_TIMEOUT_MS = 15_000;

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fields?: Record<string, string>;

  constructor(
    status: number,
    code: string,
    message: string,
    fields?: Record<string, string>
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

interface RequestOptions extends RequestInit {
  pin?: string | null;
  timeoutMs?: number;
}

async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { pin, timeoutMs = DEFAULT_TIMEOUT_MS, signal, headers, ...init } = options;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  signal?.addEventListener('abort', onExternalAbort, { once: true });

  const mergedHeaders = new Headers(headers);
  if (!mergedHeaders.has('Accept')) {
    mergedHeaders.set('Accept', 'application/json');
  }
  if (pin) {
    mergedHeaders.set('X-Admin-Pin', pin);
  }

  try {
    const response = await fetch(url, {
      ...init,
      headers: mergedHeaders,
      signal: controller.signal,
    });

    if (response.status === 204) {
      return undefined as T;
    }

    const contentType = response.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    const body = isJson ? await response.json().catch(() => null) : null;

    if (!response.ok) {
      const code = body?.error ?? `HTTP_${response.status}`;
      const message = body?.message ?? response.statusText ?? 'Request failed';
      throw new ApiError(response.status, code, message, body?.fields);
    }

    return body as T;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError(408, 'TIMEOUT', 'Request timed out or was cancelled');
    }
    throw new ApiError(0, 'NETWORK_ERROR', 'Unable to reach the wiki backend server');
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }
}

function normalizeEntry(entry: WikiEntry): WikiEntry {
  return {
    ...entry,
    steps: Array.isArray(entry.steps) ? entry.steps : [],
    ingredients: Array.isArray(entry.ingredients) ? entry.ingredients : [],
  };
}

export async function fetchEntries(
  params?: EntryFilterParams,
  signal?: AbortSignal
): Promise<WikiEntry[]> {
  const search = new URLSearchParams();
  if (params?.type) search.set('type', params.type);
  if (params?.category) search.set('category', params.category);
  if (params?.q?.trim()) search.set('q', params.q.trim());
  const qs = search.toString();
  const list = await request<WikiEntry[]>(`/api/entries${qs ? `?${qs}` : ''}`, { signal });
  return Array.isArray(list) ? list.map(normalizeEntry) : [];
}

export async function verifyAdminPin(pin: string): Promise<boolean> {
  const res = await request<{ valid: boolean }>('/api/admin/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin }),
  });
  return Boolean(res?.valid);
}

export async function createEntry(
  payload: WikiEntryPayload,
  pin: string
): Promise<WikiEntry> {
  const created = await request<WikiEntry>('/api/entries', {
    method: 'POST',
    pin,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return normalizeEntry(created);
}

export async function updateEntry(
  id: number,
  payload: WikiEntryPayload,
  pin: string
): Promise<WikiEntry> {
  const updated = await request<WikiEntry>(`/api/entries/${id}`, {
    method: 'PUT',
    pin,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return normalizeEntry(updated);
}

export async function deleteEntry(id: number, pin: string): Promise<void> {
  return request<void>(`/api/entries/${id}`, {
    method: 'DELETE',
    pin,
  });
}

export async function uploadMedia(file: File, pin: string): Promise<{ url: string }> {
  const formData = new FormData();
  formData.append('file', file);
  return request<{ url: string }>('/api/uploads', {
    method: 'POST',
    pin,
    body: formData,
    timeoutMs: 30_000,
  });
}
