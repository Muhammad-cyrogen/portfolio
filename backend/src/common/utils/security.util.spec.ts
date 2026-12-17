import { describe, expect, it } from 'vitest';
import { decryptSecret, encryptSecret, maskSecret } from './crypto.util.js';
import { pickLocalized, resolveLang } from './i18n.util.js';
import { sanitizeRichHtml } from './sanitize.util.js';

describe('Security & i18n utilities', () => {
  it('encrypts and decrypts secrets with AES-256-GCM', () => {
    process.env.ENCRYPTION_KEY =
      '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
    const token = '123456789:AAH_test_bot_token_example';
    const encrypted = encryptSecret(token);

    expect(encrypted).not.toContain(token);
    expect(encrypted.split(':')).toHaveLength(3);
    expect(decryptSecret(encrypted)).toBe(token);
    expect(maskSecret(token)).toBe('12345678••••••mple');
  });

  it('strips XSS payloads from rich HTML while keeping safe Tiptap markup', () => {
    const dirty =
      '<h2>Title</h2><p>Hello <a href="javascript:alert(1)">bad</a> <a href="https://example.com">good</a></p><script>alert(1)</script><img src="https://example.com/a.webp" onerror="alert(1)" />';
    const clean = sanitizeRichHtml(dirty);

    expect(clean).toContain('<h2>Title</h2>');
    expect(clean).toContain('https://example.com');
    expect(clean).toContain('rel="noopener noreferrer"');
    expect(clean).not.toContain('<script>');
    expect(clean).not.toContain('javascript:');
    expect(clean).not.toContain('onerror');
  });

  it('resolves language and falls back to uz when target language is empty', () => {
    expect(resolveLang('RU')).toBe('ru');
    expect(resolveLang('de')).toBe('uz');

    const localized = { uz: 'Salom', ru: '', en: 'Hello' };
    expect(pickLocalized(localized, 'en')).toBe('Hello');
    expect(pickLocalized(localized, 'ru')).toBe('Salom');
  });
});
