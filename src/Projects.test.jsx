import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Projects from './components/Projects.jsx'

describe('Projects carousel', () => {
  it('moves one slide with the keyboard arrow keys and updates the counter', () => {
    render(<Projects />)
    const track = screen.getByRole('region', { name: 'Projects carousel' })
    const slide = screen.getAllByRole('link', { name: /Open on GitHub/ })[0]
    slide.getBoundingClientRect = () => ({ width: 100 })
    track.scrollTo = vi.fn(({ left }) => {
      Object.defineProperty(track, 'scrollLeft', { configurable: true, value: left })
      fireEvent.scroll(track)
    })

    fireEvent.keyDown(track, { key: 'ArrowRight' })

    expect(track.scrollTo).toHaveBeenCalledOnce()
    expect(screen.getByText('02 / 03')).toBeInTheDocument()
  })

  it('cancels a slide link after a drag but allows a real click', () => {
    render(<Projects />)
    const slide = screen.getAllByRole('link', { name: /Open on GitHub/ })[0]
    const track = screen.getByRole('region', { name: 'Projects carousel' })

    fireEvent.pointerDown(track, { clientX: 100, pointerType: 'mouse', button: 0 })
    fireEvent.pointerMove(track, { clientX: 80, pointerType: 'mouse' })
    fireEvent.pointerUp(track, { clientX: 80, pointerType: 'mouse' })
    const draggedClick = new MouseEvent('click', { bubbles: true, cancelable: true })
    slide.dispatchEvent(draggedClick)
    expect(draggedClick.defaultPrevented).toBe(true)

    const normalClick = new MouseEvent('click', { bubbles: true, cancelable: true })
    slide.dispatchEvent(normalClick)
    expect(normalClick.defaultPrevented).toBe(false)
  })

  it('keeps the carousel horizontally contained', () => {
    render(<Projects />)
    const track = screen.getByRole('region', { name: 'Projects carousel' })
    expect(track).toHaveClass('project-carousel-track')
    expect(track).toHaveAttribute('tabindex', '0')
    expect(track.querySelectorAll('.project-slide')).toHaveLength(3)
  })
})
