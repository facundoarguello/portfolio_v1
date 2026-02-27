import { sectionAbout } from './components/sectionAbout.js';
import { sectionTimeline } from './components/sectionTimeline.js';
import { sectionTools } from './components/sectionTools.js';
import { sectionExperience } from './components/sectionExperience.js';
import { sectionContact } from './components/sectionContact.js';
import { sectionHighlights } from './components/sectionHighlights.js';
import { sectionRecruiter } from './components/sectionRecruiter.js';

export function renderPortfolio(root, profile, lang = 'en') {
  root.innerHTML = [
    sectionAbout(profile.about, lang),
    sectionHighlights(profile.highlights, lang),
    sectionRecruiter(profile.recruiter, lang),
    sectionTimeline(profile.timeline, lang),
    sectionTools(profile.tools, lang),
    sectionExperience(profile.experiences, lang),
    sectionContact(profile.contact, lang)
  ].join('');
}
