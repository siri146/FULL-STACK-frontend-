export default function FilterBar({ activeFilter, onFilterChange }) {
  const filters = ["All", "Sport", "Event", "Club"];

  const badgeColors = {
    All: "bg-gray-200 text-gray-800",
    Sport: "bg-green-100 text-green-700",
    Event: "bg-purple-100 text-purple-700",
    Club: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className="flex justify-center space-x-4 mb-6">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-2 rounded-full font-semibold transition 
            ${badgeColors[filter]} 
            ${activeFilter === filter ? "ring-2 ring-blue-500" : ""}`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
