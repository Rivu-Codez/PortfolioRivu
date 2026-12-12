import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'

function Skills() {
  return <RevealSection className="content-section" id="skills" aria-labelledby="skills-heading"><p className="section-kicker">{content.sectionNumbers.skills}</p><h2 id="skills-heading">{content.skills.heading}</h2><div className="skill-groups">{content.skills.groups.map((group) => <article className="skill-group" key={group.label}><h3>{group.label}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></RevealSection>
}

export default Skills
