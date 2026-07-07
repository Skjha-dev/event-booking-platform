import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { events } from '../data/events'
import { addBooking } from '../data/bookings'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\d{10}$/

export default function BookingForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const event = events.find((e) => e.id === parseInt(id))

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [tickets, setTickets] = useState(1)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  if (!event) {
    return (
      <div className="max-w-md mx-auto px-4 py-8">
        <p className="dark:text-gray-100">Event not found.</p>
        <Link to="/" className="text-blue-600 dark:text-blue-400 underline">Back to Home</Link>
      </div>
    )
  }

  const totalPrice = event.price * tickets

  function validate() {
    const next = {}
    if (!name.trim()) next.name = 'Name is required.'
    if (!email.trim()) next.email = 'Email is required.'
    else if (!EMAIL_RE.test(email)) next.email = 'Enter a valid email address.'
    if (!phone.trim()) next.phone = 'Phone number is required.'
    else if (!PHONE_RE.test(phone)) next.phone = 'Enter a valid 10-digit phone number.'
    if (!tickets || tickets < 1) next.tickets = 'At least 1 ticket is required.'
    return next
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      addBooking({
        id: Date.now(),
        eventId: event.id,
        eventTitle: event.title,
        name,
        email,
        phone,
        tickets,
        totalPrice,
      })

      setSubmitted(true)
      setTimeout(() => {
        navigate('/my-bookings')
      }, 1500)
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <Link to={`/event/${event.id}`} className="text-blue-600 dark:text-blue-400 underline text-sm">
        ← Back to Event
      </Link>

      <h1 className="text-2xl font-bold mt-4 dark:text-gray-100">Book: {event.title}</h1>
      <p className="text-gray-500 dark:text-gray-400">{event.date} • {event.location}</p>

      {submitted && (
        <div className="mt-4 bg-green-50 dark:bg-green-900/30 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-400 rounded-lg px-4 py-3 text-sm">
          Booking confirmed! Redirecting to My Bookings...
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <fieldset disabled={submitted} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.name && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit number"
              className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.phone && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 dark:text-gray-200">Number of Tickets</label>
            <input
              type="number"
              min="1"
              value={tickets}
              onChange={(e) => setTickets(parseInt(e.target.value) || 1)}
              className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.tickets && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.tickets}</p>}
          </div>

          <p className="font-semibold dark:text-gray-100">Total: ₹{totalPrice}</p>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {submitted ? 'Booked!' : 'Confirm Booking'}
          </button>
        </fieldset>
      </form>
    </div>
  )
}