import { UI_TEXT, pick } from '../i18n.js';

export function sectionTimeline(items, lang) {
  const t = UI_TEXT[lang];
  const columns = Math.max(items.length, 6);

  return `
    <section id="historia" class="section card">
      <h2>${t.timelineTitle}</h2>
      <p class="muted">${t.timelineHint}</p>
      <div class="timeline-legend">
        <span class="legend work">${t.work}</span>
        <span class="legend education">${t.education}</span>
      </div>
      <div class="timeline-wrap">
        <div class="timeline-line"></div>
        <div class="timeline-points" style="grid-template-columns: repeat(${columns}, minmax(130px, 1fr));">
          ${items
            .map(
              (item) => `
                <div class="timeline-point ${item.kind || 'work'}" tabindex="0">
                  <span class="dot"></span>
                  <span class="year">${item.year}</span>
                  <div class="tooltip">
                    <strong>${pick(item.title, lang)}</strong>
                    <p>${pick(item.description, lang)}</p>
                  </div>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
