import { describe, expect, it } from 'vitest'
import { content } from './content.js'

describe('portfolio content', () => {
  it('contains the agreed profile, skills, education, and contact content', () => {
    expect(content.site.name).toBe('Rivu Ghosh')
    expect(content.about.bio).toHaveLength(3)
    expect(content.about.bio.join(' ')).not.toContain('I manage my work with Git')
    expect(content.about.bio.join(' ')).not.toContain('I am seeking internship opportunities')
    expect(content.education.entries[0].qualification).toBe('B.TECH CSE (AI-ML), 1ST YEAR')
    expect(content.education.entries[0].institution).toBe('SRM Institute of Science and Technology, Ramapuram, Chennai')
    expect(content.education.entries[0]).not.toHaveProperty('expectedGraduation')
    expect(content.skills.groups[0].items).toEqual(['Python (NumPy, Pandas, Matplotlib)', 'C programming', 'Git version control and workflow management'])
    expect(content.skills.groups[0].label).toBe('Working with')
    expect(content.skills.groups[1].items).toEqual(['Scikit-learn and PyTorch', 'Mathematics for machine learning', 'GDScript (game development fundamentals)'])
    expect(content.contact.intro).toBe('I am looking for internship opportunities and hackathon teams to join. If you have a role, a project or a team that could use a motivated machine learning student, I would be glad to hear from you.')
    expect(content.hero.bubbles).toHaveLength(5)
    expect(content.labels.viewOnGithub).toBe('GitHub')
    expect(content.labels.projectViewOnGithub).toBe('View on GitHub')
    expect(content.labels.viewOnLinkedin).toBe('LinkedIn')
    expect(content.contact.github).toBe('https://github.com/Rivu-Codez')
    expect(content.contact.linkedin).toBe('https://www.linkedin.com/in/rivu-ghosh-abc2026/')
  })

  it('keeps the project list focused on project details and links', () => {
    expect(content.projects.items).toHaveLength(3)
    expect(content.projects.items.every((project) => !('screenshot' in project))).toBe(true)
    expect(content.projects.items.map((project) => project.tech)).toEqual([
      ['JavaScript'],
      ['C'],
      ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    ])
  })
})
