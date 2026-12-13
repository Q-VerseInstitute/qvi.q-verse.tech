import { marked } from 'marked';

function applyRedactions(html: string): string {
  return html
    .replace(/\[data expunged\]/gi, '<span class="redact" data-kind="expunged">[DATA EXPUNGED]</span>')
    .replace(/\[redacted\]/gi, '<span class="redact" data-kind="redacted">[REDACTED]</span>')
    .replace(/\[данные удалены\]/gi, '<span class="redact" data-kind="expunged">[ДАННЫЕ УДАЛЕНЫ]</span>')
    .replace(/\[изъято\]/gi, '<span class="redact" data-kind="redacted">[ИЗЪЯТО]</span>')
    .replace(/\[no data\]/gi, '<span class="redact" data-kind="empty">[NO DATA]</span>');
}

export function renderMarkdown(src: string): string {
  return applyRedactions(marked.parse(src) as string);
}

export function redactText(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
  return applyRedactions(escaped);
}
