import { useState } from "react";

export default function SearchBar({ onSearch, onFilter }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query, filter);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-center max-w-2xl mx-auto space-x-2"
    >
      {/* Search Input */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or description..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Filter Dropdown */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All</option>
        <option value="Sport">Sports</option>
        <option value="Event">Events</option>
        <option value="Club">Clubs</option>
      </select>

      {/* Search Button */}
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
}
