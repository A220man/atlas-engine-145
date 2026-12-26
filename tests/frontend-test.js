/** Frontend tests for Atlas Engine React scaffold. */

import { render, screen } from '@testing-library/react'
import App from '../frontend/src/App.jsx'

describe('Atlas Engine React Frontend', () => {
  test('JSX renders without errors', () => {
    // Render the App component; if JSX has syntax errors this will throw
    render(<App />)
  })

  test('Component mounts in DOM', () => {
    render(<App />)
    // Verify the h1 is in the DOM
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading.textContent).toContain('Atlas Engine 145')
  })

  test('contains links to health and API docs', () => {
    render(<App />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBe(2)
    expect(links[0]).toHaveAttribute('href', '/health')
    expect(links[1]).toHaveAttribute('href', 'http://localhost:8000/docs')
  })
})
