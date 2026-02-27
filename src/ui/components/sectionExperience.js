import { UI_TEXT, pick } from '../i18n.js';

export function sectionExperience(experiences, lang) {
  const t = UI_TEXT[lang];

  return `
    <section id="experiencia" class="section card">
      <h2>${t.experienceTitle}</h2>
      <div class="experience-grid">
        ${experiences
          .map(
            (exp) => `
              <article class="experience-item">
                <h3>${pick(exp.role, lang)}</h3>
                <p class="company">${exp.company}</p>
                <p class="period">${exp.period}</p>
                <p>${pick(exp.details, lang)}</p>
              </article>
            `
          )
          .join('')}
      </div>
    </section>
  `;
}
