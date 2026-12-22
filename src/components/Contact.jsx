import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'
import { splitSentences } from '../utils/splitSentences.js'

function Contact({ notifyRevealStart }) {
  function openEmail() {
    const emailAddress = content.contact.emailParts.join('')
    const emailLink = document.createElement('a')
    emailLink.href = `mailto:${emailAddress}`
    emailLink.hidden = true
    document.body.appendChild(emailLink)
    emailLink.click()
    emailLink.remove()
  }

  return <RevealSection notifyRevealStart={notifyRevealStart} className="content-section contact-section" id="contact" aria-labelledby="contact-heading"><p className="section-kicker reveal-heading">{content.sectionNumbers.contact}</p><h2 id="contact-heading" className="reveal-heading">{content.contact.heading}</h2><p className="section-lede contact-intro">{splitSentences(content.contact.intro).map((sentence, index) => <span className="reveal-block reveal-sentence" key={`${content.contact.intro}-${index}`}>{sentence}</span>)}</p><div className="contact-actions">{[<a key="github" className="button-link reveal-block" href={content.contact.github} target="_blank" rel="noreferrer">{content.labels.viewOnGithub}</a>, <a key="linkedin" className="button-link reveal-block" href={content.contact.linkedin} target="_blank" rel="noreferrer">{content.labels.viewOnLinkedin}</a>, <button key="email" className="button-link button-link--button reveal-block" type="button" onClick={openEmail}>{content.contact.emailLabel}</button>]}</div></RevealSection>
}

export default Contact
