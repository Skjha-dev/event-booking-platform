const STORAGE_KEY = 'eventBookings'

// Reads the current bookings array out of localStorage.
// Wrapped in try/catch because localStorage can throw (private browsing,
// corrupted JSON, storage disabled) — better to return [] than crash the app.
export function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addBooking(booking) {
  const current = getBookings()
  const updated = [...current, booking]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}