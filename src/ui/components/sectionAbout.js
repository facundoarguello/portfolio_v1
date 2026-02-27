import { UI_TEXT, pick } from '../i18n.js';

export function sectionAbout(about, lang) {
  const t = UI_TEXT[lang];
  return `
    <section id="sobre-mi" class="section card">
      <h2>${t.aboutTitle}</h2>
      <p>${pick(about, lang)}</p>
    </section>
  `;
}
