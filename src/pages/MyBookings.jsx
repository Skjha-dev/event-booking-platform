import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getBookings } from '../data/bookings'

export default function MyBookings() {
  const [bookings, setBookings] = useState(() => getBookings())

  if (bookings.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4 dark:text-gray-100">My Bookings</h1>
        <p className="text-gray-500 dark:text-gray-400">No bookings yet.</p>
        <Link to="/" className="text-blue-600 dark:text-blue-400 underline">Browse Events</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 dark:text-gray-100">My Bookings</h1>
      <div className="space-y-4">
        {bookings.map((b) => (
          <div key={b.id} className="border dark:border-gray-700 dark:bg-gray-800 rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-lg dark:text-gray-100">{b.eventTitle}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{b.name} • {b.email} • {b.phone}</p>
            <p className="text-sm dark:text-gray-300">Tickets: {b.tickets}</p>
            <p className="font-bold text-blue-700 dark:text-blue-400">₹{b.totalPrice}</p>
          </div>
        ))}
      </div>
    </div>
  )
}