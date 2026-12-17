import sanitizeHtml from 'sanitize-html';

const ALLOWED_TAGS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'br',
  'hr',
  'blockquote',
  'pre',
  'code',
  'ul',
  'ol',
  'li',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'del',
  'a',
  'img',
  'figure',
  'figcaption',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'span',
  'div',
];

const ALLOWED_ATTRIBUTES: sanitizeHtml.IOptions['allowedAttributes'] = {
  a: ['href', 'name', 'target', 'rel'],
  img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
  code: ['class'],
  pre: ['class'],
  span: ['class'],
  div: ['class'],
  th: ['colspan', 'rowspan'],
  td: ['colspan', 'rowspan'],
};

/**
 * Sanitizes Tiptap rich HTML to prevent Stored XSS.
 */
export function sanitizeRichHtml(dirty: string): string {
  if (!dirty) return '';
  return sanitizeHtml(dirty, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https'],
    },
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform('a', {
        rel: 'noopener noreferrer',
      }),
    },
  });
}

/**
 * Sanitizes every language branch ({ uz, ru, en }) of a multilingual HTML JSON object.
 */
export function sanitizeMultilingualHtml(
  input: Record<string, unknown> | null | undefined,
): Record<string, string> {
  if (!input || typeof input !== 'object') return { uz: '', ru: '', en: '' };
  const result: Record<string, string> = {};
  for (const lang of ['uz', 'ru', 'en']) {
    const val = input[lang];
    result[lang] = typeof val === 'string' ? sanitizeRichHtml(val) : '';
  }
  return result;
}
