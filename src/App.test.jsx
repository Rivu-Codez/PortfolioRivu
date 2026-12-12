import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Rivu Ghosh' })).toBeInTheDocument()
  })

  it('renders the cinematic hero CTA and portrait', () => {
    render(<App />)

    expect(screen.getByRole('img', { name: 'Portrait of Rivu Ghosh' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View selected work' })).toHaveAttribute('href', '#projects')
    expect(screen.queryByRole('button', { name: 'Open Education preview' })).not.toBeInTheDocument()
  })

  it('renders the three project GitHub links and contact links without exposing the email address', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/rivu-ghosh-abc2026/')
    expect(screen.getAllByRole('link', { name: 'GitHub' })).toHaveLength(4)
    expect(document.querySelectorAll('.project-card')).toHaveLength(3)
    expect(document.querySelectorAll('.project-card-body > .text-link')).toHaveLength(3)
    expect(document.body.innerHTML).not.toContain('rivughosh2021@gmail.com')
  })
})
