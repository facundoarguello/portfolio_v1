import { pick } from '../i18n.js';

export function sectionRecruiter(items, lang) {
  if (!items?.length) return '';

  return `
    <section class="section card">
      <h2>${lang === 'es' ? 'Perfil pro recruiter' : 'Recruiter snapshot'}</h2>
      <div class="experience-grid">
        ${items
          .map(
            (item) => `
              <article class="experience-item">
                <h3>${pick(item.title, lang)}</h3>
                <p>${pick(item.description, lang)}</p>
              </article>
            `
          )
          .join('')}
      </div>
    </section>
  `;
}
