import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'

function About() {
  return <RevealSection className="content-section about-section" id="about" aria-labelledby="about-heading"><p className="section-kicker">{content.sectionNumbers.about}</p><h2 id="about-heading">{content.about.heading}</h2><div className="section-lede about-copy">{content.about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></RevealSection>
}

export default About
