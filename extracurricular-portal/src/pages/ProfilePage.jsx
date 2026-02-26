import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

export default function ProfilePage() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <h2 className="text-xl font-bold text-red-600">
          Please log in to view your profile.
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8 shadow-lg mb-8">
        <h2 className="text-3xl font-bold mb-2">Welcome, {user.username}!</h2>
        <p className="text-lg">
          Role:{" "}
          <span className={user.role === "admin" ? "text-red-300" : "text-green-300"}>
            {user.role}
          </span>
        </p>
      </div>

      {/* Favorites Section */}
      <div>
        <h3 className="text-2xl font-bold mb-6 text-blue-700">Your Favorites</h3>
        {favorites.length === 0 ? (
          <p className="text-gray-600">You haven’t added any favorites yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((fav, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                {fav.image && (
                  <img
                    src={fav.image}
                    alt={fav.title}
                    className="w-full h-40 object-cover"
                  />
                )}
                <div className="p-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 bg-gray-200 text-gray-700">
                    {fav.type}
                  </span>
                  <h4 className="text-lg font-semibold mb-2">{fav.title}</h4>
                  <p className="text-gray-600 text-sm">{fav.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
