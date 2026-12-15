import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  const mockScrollFrame = () => vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    callback()
    return 0
  })

  const setScrollY = (value) => Object.defineProperty(window, 'scrollY', { configurable: true, value })

  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Rivu Ghosh' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Rivu Ghosh, portfolio home' })).toHaveTextContent('Portfolio')
    expect(screen.queryByText('PORTFOLIO')).not.toBeInTheDocument()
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

  it('renders the project carousel and contact links without exposing the email address', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/rivu-ghosh-abc2026/')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/Rivu-Codez')
    expect(screen.getAllByRole('link', { name: /Open on GitHub/ })).toHaveLength(3)
    const projects = screen.getByRole('region', { name: 'Projects' })
    expect(projects.querySelectorAll('.project-slide')).toHaveLength(3)
    expect(projects.querySelectorAll('.project-card, .project-card-visual, .project-column')).toHaveLength(0)
    expect([...projects.querySelectorAll('.project-slide')].map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/Rivu-Codez/STEM-Coding-Website',
      'https://github.com/Rivu-Codez/Snake-Game-In-C',
      'https://github.com/Rivu-Codez/FIFA-Probability',
    ])
    expect([...projects.querySelectorAll('.project-slide')].every((link) => link.target === '_blank' && link.rel === 'noopener noreferrer')).toBe(true)
    expect(projects).toHaveTextContent('JavaScript')
    expect(projects).toHaveTextContent('Pandas')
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

  it('hides the nav after scrolling down past the threshold', () => {
    vi.useFakeTimers()
    const frameSpy = mockScrollFrame()
    setScrollY(0)
    render(<App />)
    act(() => vi.advanceTimersByTime(3000))
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })

    setScrollY(120)
    fireEvent.scroll(window)

    expect(nav).toHaveClass('site-nav--hidden')
    frameSpy.mockRestore()
    vi.useRealTimers()
  })

  it('shows the nav when scrolling up or returning to the top', () => {
    vi.useFakeTimers()
    const frameSpy = mockScrollFrame()
    setScrollY(0)
    render(<App />)
    act(() => vi.advanceTimersByTime(3000))
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })

    setScrollY(120)
    fireEvent.scroll(window)
    expect(nav).toHaveClass('site-nav--hidden')

    setScrollY(100)
    fireEvent.scroll(window)
    expect(nav).not.toHaveClass('site-nav--hidden')

    setScrollY(0)
    fireEvent.scroll(window)
    expect(nav).not.toHaveClass('site-nav--hidden')
    frameSpy.mockRestore()
    vi.useRealTimers()
  })

  it('shows the nav when one of its links receives focus', () => {
    vi.useFakeTimers()
    const frameSpy = mockScrollFrame()
    setScrollY(0)
    render(<App />)
    act(() => vi.advanceTimersByTime(3000))
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })
    const aboutLink = screen.getByRole('link', { name: 'About' })

    setScrollY(120)
    fireEvent.scroll(window)
    expect(nav).toHaveClass('site-nav--hidden')

    fireEvent.focusIn(aboutLink)
    expect(nav).not.toHaveClass('site-nav--hidden')
    frameSpy.mockRestore()
    vi.useRealTimers()
  })
})
