import { useState, useEffect } from "react";
import ActivityCard from "../components/ActivityCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import SortBar from "../components/SortBar";

export default function SearchPage() {
  const allActivities = [
    { type: "Sport", title: "Football Tournament", description: "Inter-college football championship this weekend.", image: "https://source.unsplash.com/400x200/?football" },
    { type: "Sport", title: "Basketball League", description: "Join the campus basketball league and compete.", image: "https://source.unsplash.com/400x200/?basketball" },
    { type: "Event", title: "Tech Fest 2026", description: "Annual technology festival with hackathons, workshops, and guest lectures.", image: "https://source.unsplash.com/400x200/?technology,event" },
    { type: "Event", title: "Cultural Night", description: "An evening of music, dance, and drama performances.", image: "https://source.unsplash.com/400x200/?concert,stage" },
    { type: "Club", title: "Coding Club", description: "Solve problems, build projects, and prepare for hackathons.", image: "https://source.unsplash.com/400x200/?coding,computer" },
    { type: "Club", title: "Photography Club", description: "Capture campus life and learn creative photography techniques.", image: "https://source.unsplash.com/400x200/?photography,camera" }
  ];

  const [filteredActivities, setFilteredActivities] = useState(allActivities);
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleFavorite = (activity, add) => {
    if (add) {
      setFavorites([...favorites, activity]);
    } else {
      setFavorites(favorites.filter((fav) => fav.title !== activity.title));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">
        Search All Activities
      </h2>

      {/* Search + Filter + Sort */}
      <SearchBar onSearch={(query) => {
        const results = allActivities.filter((activity) =>
          activity.title.toLowerCase().includes(query.toLowerCase()) ||
          activity.description.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredActivities(results);
      }} />
      <FilterBar activeFilter="All" onFilterChange={() => {}} />
      <SortBar sortOption="default" onSortChange={() => {}} />

      {/* Results */}
      {filteredActivities.length === 0 ? (
        <p className="text-gray-600 text-center mt-6">No activities found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {filteredActivities.map((activity, index) => (
            <ActivityCard
              key={index}
              type={activity.type}
              title={activity.title}
              description={activity.description}
              image={activity.image}
              onFavorite={handleFavorite}
            />
          ))}
        </div>
      )}

      {/* Favorites Section */}
      {favorites.length > 0 && (
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-6 text-red-600">Your Favorites</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((fav, index) => (
              <ActivityCard
                key={index}
                type={fav.type}
                title={fav.title}
                description={fav.description}
                image={fav.image}
                onFavorite={handleFavorite}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
