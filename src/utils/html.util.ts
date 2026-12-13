import sanitize from 'sanitize-html';

export const defaultSanitizeOptions: sanitize.IOptions = {
  allowedTags: [],
};

/**
 * Allow-list sanitizer for trusted-but-rendered rich content (blog posts, etc.).
 * Works on both server and client (unlike DOMPurify, which needs a DOM).
 */
export const richTextSanitizeOptions: sanitize.IOptions = {
  allowedTags: [
    ...sanitize.defaults.allowedTags,
    'img',
    'article',
    'h1',
    'h2',
    'h6',
    'u',
    'i',
    'b',
    'span',
    'div',
  ],
  allowedAttributes: {
    ...sanitize.defaults.allowedAttributes,
    '*': ['class', 'style'],
    a: ['href', 'name', 'target', 'rel'],
    img: ['src', 'alt', 'width', 'height', 'loading'],
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedStyles: {
    '*': {
      'text-align': [/^(left|right|center|justify)$/],
      'font-weight': [/^\w+$/],
      'font-style': [/^\w+$/],
      'text-decoration': [/^[\w\s-]+$/],
    },
  },
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs:
        attribs.target === '_blank'
          ? { ...attribs, rel: 'noopener noreferrer' }
          : attribs,
    }),
  },
};

export const sanitizeRichText = (html: string): string =>
  sanitize(html, richTextSanitizeOptions);
