import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'

function Contact() {
  function openEmail() {
    const emailAddress = content.contact.emailParts.join('')
    const emailLink = document.createElement('a')
    emailLink.href = `mailto:${emailAddress}`
    emailLink.hidden = true
    document.body.appendChild(emailLink)
    emailLink.click()
    emailLink.remove()
  }

  return <RevealSection className="content-section contact-section" id="contact" aria-labelledby="contact-heading"><p className="section-kicker">{content.sectionNumbers.contact}</p><h2 id="contact-heading">{content.contact.heading}</h2><p className="section-lede">{content.contact.intro}</p><div className="contact-actions"><a className="button-link" href={content.contact.github} target="_blank" rel="noreferrer">{content.labels.viewOnGithub}</a><a className="button-link" href={content.contact.linkedin} target="_blank" rel="noreferrer">{content.labels.viewOnLinkedin}</a><button className="button-link button-link--button" type="button" onClick={openEmail}>{content.contact.emailLabel}</button></div></RevealSection>
}

export default Contact
