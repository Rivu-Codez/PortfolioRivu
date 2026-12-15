import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'

function About({ notifyRevealStart }) {
  return <RevealSection notifyRevealStart={notifyRevealStart} className="content-section about-section" id="about" aria-labelledby="about-heading"><p className="section-kicker reveal-heading">{content.sectionNumbers.about}</p><h2 id="about-heading" className="reveal-heading">{content.about.heading}</h2><div className="section-lede about-copy">{content.about.bio.map((paragraph) => <p className="reveal-block" key={paragraph}>{paragraph}</p>)}</div></RevealSection>
}

export default About
