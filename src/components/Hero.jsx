import { useNavigate } from 'react-router-dom'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section className="bg-blue-700 dark:bg-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Find Events Worth Showing Up For
        </h1>
        <p className="mt-4 text-blue-100 max-w-xl mx-auto">
          Concerts, workshops, seminars, and festivals — browse what's happening
          and book your tickets in minutes.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => navigate('/events')}
            className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50"
          >
            Browse Events
          </button>
          <button
            onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            View Categories
          </button>
        </div>
      </div>
    </section>
  )
}