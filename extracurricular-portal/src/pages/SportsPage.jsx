import { useState } from "react";
import ActivityCard from "../components/ActivityCard";
import SearchBar from "../components/SearchBar";

export default function SportsPage() {
  const allSports = [
    { title: "Football Tournament", description: "Inter-college football championship this weekend.", image: "https://source.unsplash.com/400x200/?football" },
    { title: "Basketball League", description: "Join the campus basketball league and compete.", image: "https://source.unsplash.com/400x200/?basketball" },
    { title: "Cricket Match", description: "Friendly cricket match between departments.", image: "https://source.unsplash.com/400x200/?cricket" }
  ];

  const [filteredSports, setFilteredSports] = useState(allSports);

  const handleSearch = (query) => {
    const results = allSports.filter((sport) =>
      sport.title.toLowerCase().includes(query.toLowerCase()) ||
      sport.description.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredSports(results);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Sports Activities</h2>
      <SearchBar onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredSports.map((sport, index) => (
          <ActivityCard
            key={index}
            title={sport.title}
            description={sport.description}
            image={sport.image}
          />
        ))}
      </div>
    </div>
  );
}
