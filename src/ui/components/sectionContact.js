import { UI_TEXT } from '../i18n.js';

export function sectionContact(contact, lang) {
  const t = UI_TEXT[lang];

  return `
    <section id="contacto" class="section card contact">
      <h2>${t.contactTitle}</h2>
      <p>${t.contactText}</p>
      <div class="contact-actions">
        <a class="btn btn-primary" href="mailto:${contact.email}">${t.sendEmail}</a>
        <a class="btn btn-secondary" href="tel:+5493512215828">${t.call}</a>
      </div>
      <ul class="contact-list">
        <li><strong>Email:</strong> ${contact.email}</li>
        <li><strong>Tel:</strong> ${contact.phone}</li>
        <li><strong>LinkedIn:</strong> <a href="${contact.linkedin}" target="_blank" rel="noreferrer">${t.linkedinProfile}</a></li>
        <li><strong>GitHub:</strong> <a href="${contact.github}" target="_blank" rel="noreferrer">${t.githubRepos}</a></li>
      </ul>
    </section>
  `;
}
