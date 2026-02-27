import { StaticPortfolioRepository } from '../infrastructure/repositories/StaticPortfolioRepository.js';
import { GetPortfolioData } from '../application/usecases/GetPortfolioData.js';
import { renderPortfolio } from './renderPortfolio.js';
import { UI_TEXT } from './i18n.js';

const repository = new StaticPortfolioRepository();
const getPortfolioData = new GetPortfolioData(repository);
const profile = getPortfolioData.execute();
const app = document.getElementById('app');

let currentLang = 'en';

function renderStaticText(lang) {
  const t = UI_TEXT[lang];
  document.documentElement.lang = lang;
  document.getElementById('nav-about').textContent = t.navAbout;
  document.getElementById('nav-timeline').textContent = t.navTimeline;
  document.getElementById('nav-tools').textContent = t.navTools;
  document.getElementById('nav-experience').textContent = t.navExperience;
  document.getElementById('hero-badge').textContent = t.badge;
  document.getElementById('hero-description').textContent = t.heroDescription;
  document.getElementById('hero-contact').textContent = t.contact;
  document.getElementById('hero-call').textContent = t.call;
  document.getElementById('footer-text').textContent = t.footer;
}

function render(lang) {
  currentLang = lang;
  renderStaticText(lang);
  renderPortfolio(app, profile, lang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => render(btn.dataset.lang));
});

render(currentLang);
document.getElementById('year').textContent = new Date().getFullYear();
