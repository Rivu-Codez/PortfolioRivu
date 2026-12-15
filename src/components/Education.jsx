import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'

function Education({ notifyRevealStart }) {
  return <RevealSection notifyRevealStart={notifyRevealStart} className="content-section" id="education" aria-labelledby="education-heading"><p className="section-kicker reveal-heading">{content.sectionNumbers.education}</p><h2 id="education-heading" className="reveal-heading">{content.education.heading}</h2><div className="education-list">{content.education.entries.map((entry) => <article className="education-item reveal-block" key={entry.qualification}><h3>{entry.qualification}</h3><p className="education-institution">{entry.institution}</p><p className="education-details">{entry.details}</p>{entry.expectedGraduation && <p className="education-graduation">{entry.expectedGraduation}</p>}</article>)}</div></RevealSection>
}

export default Education
