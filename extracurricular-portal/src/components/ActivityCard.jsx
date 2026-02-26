import { useState } from "react";

export default function ActivityCard({ title, description, image, type, onFavorite }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    onFavorite({ title, description, image, type }, !isFavorite);
  };

  const badgeColors = {
    Sport: "bg-green-100 text-green-700",
    Event: "bg-purple-100 text-purple-700",
    Club: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition relative">
      {image && (
        <img src={image} alt={title} className="w-full h-40 object-cover" />
      )}
      <div className="p-4">
        {type && (
          <span
            className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 ${badgeColors[type]}`}
          >
            {type}
          </span>
        )}
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>

        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition 
            ${isFavorite ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
        >
          {isFavorite ? "★ Favorited" : "☆ Add to Favorites"}
        </button>
      </div>
    </div>
  );
}
