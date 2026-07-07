import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function getTimeRemaining(dateStr, timeStr) {
  const target = new Date(`${dateStr}T${timeStr}`)
  const diff = target - new Date()

  if (diff <= 0) return null

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  return { days, hours, minutes }
}

export default function EventCard({ event }) {
  const startTime = event.schedule?.[0]?.time || "00:00"

  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(event.date, startTime))

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining(event.date, startTime))
    }, 60000)

    return () => clearInterval(interval)
  }, [event.date, startTime])

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="relative">
        <img src={event.image} alt={event.title} className="w-full h-48 object-cover" loading="lazy" />

        {timeLeft && (
          <span className="absolute top-2 right-2 bg-black/70 text-white text-xs font-mono px-2 py-1 rounded">
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold dark:text-gray-100">{event.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{event.date} • {event.location}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">{event.description}</p>
        <div className="flex justify-between items-center mt-3">
          <span className="font-bold text-blue-700 dark:text-blue-400">₹{event.price}</span>
          <Link
            to={`/event/${event.id}`}
            className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}