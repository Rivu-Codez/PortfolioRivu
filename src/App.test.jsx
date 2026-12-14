import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Rivu Ghosh' })).toBeInTheDocument()
  })

  it('renders the cinematic hero CTA and portrait', () => {
    render(<App />)

    const portrait = screen.getByRole('img', { name: 'Portrait of Rivu Ghosh' })

    expect(portrait).toBeInTheDocument()
    expect(portrait.closest('.portrait')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Explore my work/ })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '#contact')
    const sectionTiles = screen.getByRole('navigation', { name: 'Explore portfolio sections' })
    expect(sectionTiles.querySelectorAll('a')).toHaveLength(5)
    expect([...sectionTiles.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual([
      '#about',
      '#education',
      '#skills',
      '#projects',
      '#contact',
    ])
    expect(screen.queryByText('01 / 05')).not.toBeInTheDocument()
    expect(screen.queryByText('Scroll')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Open Education preview' })).not.toBeInTheDocument()
  })

  it('does not render an expected graduation line', () => {
    render(<App />)

    expect(screen.queryByText('Expected graduation: 2030')).not.toBeInTheDocument()
  })

  it('renders the three project GitHub links and contact links without exposing the email address', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/rivu-ghosh-abc2026/')
    expect(screen.getAllByRole('link', { name: 'GitHub' })).toHaveLength(4)
    const projects = screen.getByRole('region', { name: 'Projects' })
    expect(projects.querySelectorAll('.project-card')).toHaveLength(3)
    expect(projects.querySelectorAll('.project-card-visual')).toHaveLength(3)
    expect([...projects.querySelectorAll('.project-card-visual span')].map((label) => label.textContent)).toEqual([
      'Screenshot coming soon',
      'Screenshot coming soon',
      'Screenshot coming soon',
    ])
    expect(projects.querySelectorAll('.project-tags')).toHaveLength(3)
    expect(projects.querySelectorAll('.project-tags--empty')).toHaveLength(2)
    expect([...projects.querySelectorAll('.project-card .text-link')].map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/Rivu-Codez/STEM-Coding-Website',
      'https://github.com/Rivu-Codez/Snake-Game-In-C',
      'https://github.com/Rivu-Codez/FIFA-Probability',
    ])
    expect(document.body.innerHTML).not.toContain('rivughosh2021@gmail.com')
  })

  it('opens the obfuscated email address through a temporary mail link', () => {
    render(<App />)
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})

    fireEvent.click(screen.getByRole('button', { name: 'Email me' }))

    expect(clickSpy).toHaveBeenCalled()
    expect(document.body.innerHTML).not.toContain('rivughosh2021@gmail.com')
    clickSpy.mockRestore()
  })
})
