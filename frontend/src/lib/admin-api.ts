'use client';

import { getPublicApiUrl } from './api';

export async function adminFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
  retryOn401 = true,
): Promise<T> {
  const url = `${getPublicApiUrl()}${path.startsWith('/') ? path : `/${path}`}`;
  const isFormData =
    typeof FormData !== 'undefined' && options.body instanceof FormData;

  const res = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers || {}),
    },
  });

  if (res.status === 401 && retryOn401 && !path.includes('/auth/')) {
    const refreshRes = await fetch(`${getPublicApiUrl()}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    });
    if (refreshRes.ok) {
      return adminFetch<T>(path, options, false);
    }
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as {
      message?: string | string[];
    };
    const msg = Array.isArray(body.message)
      ? body.message.join(', ')
      : body.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return (await res.json()) as T;
}

export async function uploadAdminMedia(file: File) {
  const form = new FormData();
  form.append('file', file);
  return adminFetch<{
    id: string;
    fileName: string;
    originalName: string;
    url: string;
    mimeType: string;
    size: number;
  }>('/admin/media/upload', {
    method: 'POST',
    body: form,
  });
}

export type MultilingualMap = { uz: string; ru: string; en: string };

export function ensureLangMap(val: unknown): MultilingualMap {
  if (val && typeof val === 'object') {
    const r = val as Record<string, unknown>;
    return {
      uz: typeof r.uz === 'string' ? r.uz : '',
      ru: typeof r.ru === 'string' ? r.ru : '',
      en: typeof r.en === 'string' ? r.en : '',
    };
  }
  return { uz: '', ru: '', en: '' };
}
