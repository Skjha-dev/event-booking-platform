import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Lazy initializer: reads localStorage (or system preference as a fallback)
  // only once, on first render, instead of on every re-render.
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved !== null) return saved === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Whenever darkMode changes, add/remove the 'dark' class on <html> (which is
  // what makes every dark: className in the app take effect) and persist it.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  return (
    <nav className="sticky top-0 z-50 bg-blue-700 dark:bg-gray-900 text-white px-6 py-4 relative transition-colors">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-xl font-bold" onClick={() => setMenuOpen(false)}>
          EventBooking
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-blue-200">Home</Link>
          <Link to="/events" className="hover:text-blue-200">Events</Link>
          <Link to="/my-bookings" className="hover:text-blue-200">My Bookings</Link>

          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full hover:bg-blue-600 dark:hover:bg-gray-800 transition-colors"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
            className="p-2"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="p-1"
          >
            {menuOpen ? (
              <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 pb-2">
          <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">Home</Link>
          <Link to="/events" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">Events</Link>
          <Link to="/my-bookings" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">My Bookings</Link>
        </div>
      )}
    </nav>
  )
}