import ActivityCard from "../components/ActivityCard";

export default function EventsPage() {
  const events = [
    {
      title: "Tech Fest 2026",
      description: "Annual technology festival with hackathons, workshops, and guest lectures.",
      image: "https://source.unsplash.com/400x200/?technology,event"
    },
    {
      title: "Cultural Night",
      description: "An evening of music, dance, and drama performances by students.",
      image: "https://source.unsplash.com/400x200/?concert,stage"
    },
    {
      title: "Science Exhibition",
      description: "Showcase of innovative student projects and research.",
      image: "https://source.unsplash.com/400x200/?science,exhibition"
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <ActivityCard
            key={index}
            title={event.title}
            description={event.description}
            image={event.image}
          />
        ))}
      </div>
    </div>
  );
}
