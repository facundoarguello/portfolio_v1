export class Profile {
  constructor({ about, timeline, highlights, recruiter, tools, experiences, contact }) {
    this.about = about;
    this.timeline = timeline;
    this.highlights = highlights || [];
    this.recruiter = recruiter || [];
    this.tools = tools;
    this.experiences = experiences;
    this.contact = contact;
  }
}
