const CATEGORY_ICONS = {
  Concert: "🎤",
  Workshop: "🛠️",
  Seminar: "🎓",
  Festival: "🎉",
}

export default function Categories({ categories, onSelect }) {
  function handleClick(cat) {
    onSelect(cat)
  }

  return (
    <section id="categories" className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6 dark:text-gray-100">Browse by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className="border dark:border-gray-700 dark:bg-gray-800 rounded-xl p-6 text-center hover:border-blue-500 hover:shadow-md transition"
          >
            <div className="text-3xl mb-2">{CATEGORY_ICONS[cat] || "📅"}</div>
            <p className="font-medium dark:text-gray-100">{cat}</p>
          </button>
        ))}
      </div>
    </section>
  )
}