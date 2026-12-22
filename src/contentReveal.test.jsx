import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Skills from './components/Skills.jsx'
import { content } from './content.js'
import { animationConfig } from './animationConfig.js'
import { splitSentences } from './utils/splitSentences.js'

describe('content reveal granularity', () => {
  it('splits sentences without splitting B.Tech and preserves exact text', () => {
    const educationText = content.education.entries[0].details
    const sentences = splitSentences(educationText)

    expect(sentences.some((sentence) => sentence.includes('B.Tech in Computer'))).toBe(true)
    expect(sentences.join('')).toBe(educationText)
  })

  it('renders each requested content item with a reveal class', () => {
    render(<><About /><Education /><Skills /><Contact /></>)

    expect(document.querySelectorAll('#about .reveal-sentence')).toHaveLength(8)
    expect(document.querySelectorAll('#education h3.reveal-block, #education .education-institution.reveal-block, #education .education-details .reveal-sentence')).toHaveLength(6)
    expect(document.querySelectorAll('#skills h3.reveal-block, #skills li.reveal-block')).toHaveLength(8)
    expect(document.querySelectorAll('#contact .contact-intro .reveal-sentence, #contact .contact-actions .reveal-block')).toHaveLength(5)
    expect([...document.querySelectorAll('#about .about-copy p')].map((paragraph) => paragraph.textContent)).toEqual(content.about.bio)
    expect(document.querySelector('#education .education-details').textContent).toBe(content.education.entries[0].details)
    expect(document.querySelector('#contact .contact-intro').textContent).toBe(content.contact.intro)
  })

  it('keeps the reveal timing within the requested limits', () => {
    expect(animationConfig.reveal.blockDistance).toBe(24)
    expect(animationConfig.reveal.duration).toBeCloseTo(0.7)
    expect(animationConfig.reveal.stagger).toBeCloseTo(0.12)
    expect(animationConfig.reveal.maxStagger).toBeLessThanOrEqual(0.8)
    expect(animationConfig.reveal.duration + animationConfig.reveal.maxStagger).toBeLessThanOrEqual(2)
  })
})
