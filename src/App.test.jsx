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
    expect(screen.getByText('B.Tech CSE (AI-ML), 1st year')).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(screen.queryByText('B.Tech CSE (AI-ML), 1st year')).not.toBeInTheDocument()
    })
  })
})
