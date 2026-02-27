import { pick } from '../i18n.js';

export function sectionHighlights(items, lang) {
  if (!items?.length) return '';

  return `
    <section class="section highlights-grid">
      ${items
        .map(
          (item) => `
            <article class="highlight-card">
              <p class="highlight-label">${pick(item.label, lang)}</p>
              <h3>${pick(item.value, lang)}</h3>
            </article>
          `
        )
        .join('')}
    </section>
  `;
}
