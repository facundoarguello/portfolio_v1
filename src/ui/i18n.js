export const UI_TEXT = {
  es: {
    navAbout: 'Sobre mí',
    navTimeline: 'Historia',
    navTools: 'Herramientas',
    navExperience: 'Experiencia',
    badge: 'Backend · Go · Python · Cloud',
    heroDescription: 'Software Engineer enfocado en backend, arquitectura robusta y entrega de valor con velocidad.',
    contact: 'Contactame',
    call: 'Llamar',
    footer: 'Portfolio estático para GitHub Pages',
    aboutTitle: 'Sobre mí',
    timelineTitle: 'Historia',
    timelineHint: 'Pasá el mouse por cada punto para ver la descripción. Verde = trabajo, Naranja = educación.',
    work: 'Trabajo',
    education: 'Educación',
    toolsTitle: 'Herramientas y tecnologías',
    toolsHint: 'Stack de desarrollo, cloud, observabilidad y delivery. En AWS, pasá por encima para ver servicios usados.',
    experienceTitle: 'Experiencia laboral',
    contactTitle: 'Contactame',
    contactText: '¿Querés que trabajemos juntos? Escribime y coordinamos.',
    sendEmail: 'Enviar email',
    linkedinProfile: 'Perfil',
    githubRepos: 'Repos'
  },
  en: {
    navAbout: 'About',
    navTimeline: 'Timeline',
    navTools: 'Tools',
    navExperience: 'Experience',
    badge: 'Backend · Go · Python · Cloud',
    heroDescription: 'Software Engineer focused on backend, robust architecture and fast value delivery.',
    contact: 'Contact me',
    call: 'Call',
    footer: 'Static portfolio for GitHub Pages',
    aboutTitle: 'About me',
    timelineTitle: 'Timeline',
    timelineHint: 'Hover each point to see details. Green = work, Orange = education.',
    work: 'Work',
    education: 'Education',
    toolsTitle: 'Tools & Technologies',
    toolsHint: 'Development, cloud, observability and delivery stack. Hover AWS to see services used.',
    experienceTitle: 'Work Experience',
    contactTitle: 'Contact me',
    contactText: 'Want to work together? Send me a message and let’s talk.',
    sendEmail: 'Send email',
    linkedinProfile: 'Profile',
    githubRepos: 'Repos'
  }
};

export function pick(value, lang = 'en') {
  if (value && typeof value === 'object') return value[lang] ?? value.en ?? value.es ?? '';
  return value ?? '';
}
