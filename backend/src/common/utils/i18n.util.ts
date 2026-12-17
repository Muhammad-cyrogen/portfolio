export const SUPPORTED_LANGS = ['uz', 'ru', 'en'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

export const DEFAULT_LANG: SupportedLang = 'uz';

export function resolveLang(raw?: string | null): SupportedLang {
  if (!raw) return DEFAULT_LANG;
  const normalized = raw.toLowerCase().trim();
  if (normalized === 'ru' || normalized === 'en' || normalized === 'uz') {
    return normalized;
  }
  return DEFAULT_LANG;
}

/**
 * Picks the localized string for `lang`, falling back to `uz` (primary),
 * then `en`, then `ru`, then empty string.
 */
export function pickLocalized(
  value: unknown,
  lang: SupportedLang,
): string {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';

  const record = value as Record<string, unknown>;
  const preferred = record[lang];
  if (typeof preferred === 'string' && preferred.trim().length > 0) {
    return preferred;
  }

  for (const fallback of [DEFAULT_LANG, 'en', 'ru'] as const) {
    const candidate = record[fallback];
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate;
    }
  }

  return '';
}
