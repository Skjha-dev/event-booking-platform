export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-2">EventBooking</h3>
          <p className="text-sm text-gray-400">
            Discover and book tickets for concerts, workshops, seminars, and festivals near you.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Contact</h4>
          <p className="text-sm text-gray-400">support@eventbooking.com</p>
          <p className="text-sm text-gray-400">+91 98765 43210</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Follow Us</h4>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white">
              Instagram
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white">
              Twitter
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center text-sm text-gray-500 py-4">
        © {new Date().getFullYear()} EventBooking. All rights reserved.
      </div>
    </footer>
  )
}