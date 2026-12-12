import { content } from '../content.js'

function About() {
  return <section className="content-section about-section" id="about" aria-labelledby="about-heading"><p className="section-kicker">{content.sectionNumbers.about}</p><h2 id="about-heading">{content.about.heading}</h2><p className="section-lede">{content.about.bio}</p></section>
}

export default About
