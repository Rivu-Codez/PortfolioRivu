import { content } from '../content.js'

function Education() {
  return <section className="content-section" id="education" aria-labelledby="education-heading"><p className="section-kicker">{content.sectionNumbers.education}</p><h2 id="education-heading">{content.education.heading}</h2><div className="education-list">{content.education.entries.map((entry) => <article className="education-item" key={entry.qualification}><h3>{entry.qualification}</h3></article>)}</div></section>
}

export default Education
