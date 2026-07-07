import { Link, useNavigate } from 'react-router-dom'
import { events } from '../data/events'
import EventCard from '../components/EventCard'
import Hero from '../components/Hero'
import Categories from '../components/Categories'

export default function Home() {
  const navigate = useNavigate()
  const categories = [...new Set(events.map((e) => e.category))]

  const featuredEvents = events.slice(0, 3)

  function handleCategorySelect(category) {
    navigate(`/events?category=${encodeURIComponent(category)}`)
  }

  return (
    <div>
      <Hero />

      <Categories categories={categories} onSelect={handleCategorySelect} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold dark:text-gray-100">Featured Events</h2>
          <Link to="/events" className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium">
            View all events →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  )
}