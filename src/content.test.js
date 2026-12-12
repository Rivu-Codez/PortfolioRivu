import { describe, expect, it } from 'vitest'
import { content } from './content.js'

describe('portfolio content', () => {
  it('contains the agreed profile, skills, education, and contact content', () => {
    expect(content.site.name).toBe('Rivu Ghosh')
    expect(content.education.entries[0].qualification).toBe('B.Tech CSE (AI-ML), 1st year')
    expect(content.education.entries[0].institution).toBe('SRM University, Ramapuram, Chennai')
    expect(content.skills.groups[0].items).toContain('Python (with NumPy, Matplotlib and Pandas)')
    expect(content.skills.groups[0].label).toBe('Working With')
    expect(content.skills.groups[0].items).toContain('C programming language')
    expect(content.skills.groups[0].items).toContain('managing workflows using git')
    expect(content.skills.groups[1].items).toEqual(['GDScript (preliminary)', 'Mathematics for ML', 'Learning AI Tools'])
    expect(content.contact.intro).toBe('Interested in working with projects or learning together? Reach out')
    expect(content.hero.bubbles).toHaveLength(5)
    expect(content.contact.github).toBe('https://github.com/Rivu-Codez')
    expect(content.contact.linkedin).toBe('https://www.linkedin.com/in/rivu-ghosh-abc2026/')
  })

  it('keeps project screenshot slots empty until screenshots are supplied', () => {
    expect(content.projects.items).toHaveLength(3)
    expect(content.projects.items.every((project) => project.screenshot === null)).toBe(true)
  })
})
