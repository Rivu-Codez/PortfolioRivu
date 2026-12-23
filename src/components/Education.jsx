import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'
import { splitSentences } from '../utils/splitSentences.js'

function renderQualification(qualification) {
  const marker = '(AI-ML)'
  const markerIndex = qualification.indexOf(marker)
  if (markerIndex === -1) return qualification
  return <>{qualification.slice(0, markerIndex)}<span className="education-qualification-nowrap">{marker}</span>{qualification.slice(markerIndex + marker.length)}</>
}

function Education({ notifyRevealStart }) {
  return <RevealSection notifyRevealStart={notifyRevealStart} className="content-section" id="education" aria-labelledby="education-heading"><p className="section-kicker reveal-heading">{content.sectionNumbers.education}</p><h2 id="education-heading" className="reveal-heading">{content.education.heading}</h2><div className="education-list">{content.education.entries.map((entry) => <article className="education-item" key={entry.qualification}><h3 className="reveal-block">{renderQualification(entry.qualification)}</h3><p className="education-institution reveal-block">{entry.institution}</p><p className="education-details">{splitSentences(entry.details).map((sentence, index) => <span className="reveal-block reveal-sentence" key={`${entry.qualification}-${index}`}>{sentence}</span>)}</p>{entry.expectedGraduation && <p className="education-graduation reveal-block">{entry.expectedGraduation}</p>}</article>)}</div></RevealSection>
}

export default Education
