/**
 * Render a plain string with `backtick` tokens as <code>, escaping HTML first.
 * Used for card blurbs authored in src/data/site.ts so copy stays plain text.
 */
const escapeHtml = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const renderInlineCode = (text: string): string =>
  escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
