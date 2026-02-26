export default function SortBar({ sortOption, onSortChange }) {
  return (
    <div className="flex justify-end mb-6">
      <select
        value={sortOption}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="default">Sort By</option>
        <option value="titleAsc">Title (A → Z)</option>
        <option value="titleDesc">Title (Z → A)</option>
        <option value="typeAsc">Category (A → Z)</option>
        <option value="typeDesc">Category (Z → A)</option>
      </select>
    </div>
  );
}
