import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'

function Education() {
  return <RevealSection className="content-section" id="education" aria-labelledby="education-heading"><p className="section-kicker">{content.sectionNumbers.education}</p><h2 id="education-heading">{content.education.heading}</h2><div className="education-list">{content.education.entries.map((entry) => <article className="education-item" key={entry.qualification}><h3>{entry.qualification}</h3><p className="education-institution">{entry.institution}</p><p className="education-details">{entry.details}</p>{entry.expectedGraduation && <p className="education-graduation">{entry.expectedGraduation}</p>}</article>)}</div></RevealSection>
}

export default Education
