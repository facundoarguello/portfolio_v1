import { UI_TEXT, pick } from '../i18n.js';

export function sectionTools(tools, lang) {
  const t = UI_TEXT[lang];

  return `
    <section id="herramientas" class="section card">
      <h2>${t.toolsTitle}</h2>
      <p class="muted">${t.toolsHint}</p>
      <div class="tools-grid">
        ${tools
          .map(
            (tool) => `
              <article class="tool-card">
                ${tool.icon ? `<img src="${tool.icon}" alt="${pick(tool.name, lang)}" loading="lazy" />` : `<span class="tool-emoji">${tool.emoji || '🛠️'}</span>`}
                <h3>${pick(tool.name, lang)}</h3>
                ${tool.details ? `<p class="tool-hint">${pick(tool.details, lang)}</p>` : ''}
              </article>
            `
          )
          .join('')}
      </div>
    </section>
  `;
}
