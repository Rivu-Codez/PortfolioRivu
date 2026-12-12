import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Rivu Ghosh' })).toBeInTheDocument()
  })

  it('opens a bubble preview on click and closes it with Escape', async () => {
    render(<App />)
    const educationBubble = screen.getAllByRole('button', { name: 'Open Education preview' })[0]

    fireEvent.click(educationBubble)
    expect(screen.getByRole('status')).toHaveTextContent('B.Tech CSE (AI-ML), 1st year')

    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(screen.queryByRole('status')).not.toBeInTheDocument()
    })
  })

  it('renders the three project GitHub links and contact links without exposing the email address', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'View on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/rivu-ghosh-abc2026/')
    expect(screen.getAllByRole('link', { name: 'View on GitHub' })).toHaveLength(4)
    expect(document.body.innerHTML).not.toContain('rivughosh2021@gmail.com')
  })
})
