import ActivityCard from "../components/ActivityCard";

export default function ClubsPage() {
  const clubs = [
    {
      title: "Coding Club",
      description: "Join peers to solve problems, build projects, and prepare for hackathons.",
      image: "https://source.unsplash.com/400x200/?coding,computer"
    },
    {
      title: "Photography Club",
      description: "Capture campus life and learn creative photography techniques.",
      image: "https://source.unsplash.com/400x200/?photography,camera"
    },
    {
      title: "Drama Club",
      description: "Express yourself through theatre, acting, and stage performances.",
      image: "https://source.unsplash.com/400x200/?drama,theatre"
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Student Clubs</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {clubs.map((club, index) => (
          <ActivityCard
            key={index}
            title={club.title}
            description={club.description}
            image={club.image}
          />
        ))}
      </div>
    </div>
  );
}
