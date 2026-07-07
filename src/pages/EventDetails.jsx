import { useParams, Link } from 'react-router-dom'
import { events } from '../data/events'

export default function EventDetails() {
  const { id } = useParams()
  const event = events.find((e) => e.id === parseInt(id))

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <p className="dark:text-gray-100">Event not found.</p>
        <Link to="/" className="text-blue-600 dark:text-blue-400 underline">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/" className="text-blue-600 dark:text-blue-400 underline text-sm">← Back to Events</Link>

      <img
        src={event.image}
        alt={event.title}
        className="w-full h-72 object-cover rounded-xl mt-4"
      />

      <h1 className="text-3xl font-bold mt-6 dark:text-gray-100">{event.title}</h1>
      <p className="text-gray-500 dark:text-gray-400 mt-1">{event.date} • {event.location}</p>
      <p className="text-2xl font-bold text-blue-700 dark:text-blue-400 mt-4">₹{event.price}</p>

      <p className="mt-6 text-gray-700 dark:text-gray-300 leading-relaxed">{event.description}</p>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3 dark:text-gray-100">Event Schedule</h2>
        <ul className="space-y-2">
          {event.schedule.map((item, idx) => (
            <li key={idx} className="flex gap-4 text-sm border-l-2 border-blue-500 pl-4">
              <span className="font-mono text-gray-500 dark:text-gray-400 w-16 shrink-0">{item.time}</span>
              <span className="text-gray-700 dark:text-gray-300">{item.activity}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 gap-6">
        <div className="border dark:border-gray-700 dark:bg-gray-800 rounded-xl p-4">
          <h3 className="font-semibold mb-2 dark:text-gray-100">Organizer</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">{event.organizer.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{event.organizer.email}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{event.organizer.phone}</p>
        </div>
        <div className="border dark:border-gray-700 dark:bg-gray-800 rounded-xl p-4">
          <h3 className="font-semibold mb-2 dark:text-gray-100">Venue Details</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">{event.venueDetails}</p>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 dark:bg-gray-800 border border-blue-200 dark:border-gray-700 rounded-xl p-4">
        <h3 className="font-semibold mb-1 dark:text-gray-100">Registration Info</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Tickets are non-refundable but transferable. You'll receive a confirmation email after booking.
        </p>
      </div>

      <Link
        to={`/book/${event.id}`}
        className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Book Now
      </Link>
    </div>
  )
}