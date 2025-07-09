
import { useState } from "react";
import { Button } from "@/components/ui/button";

const EventsSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  
  const filters = ["All", "Webinars", "Hackathons", "Internships", "Freelance"];
  
  const events = [
    {
      title: "React Development Workshop",
      type: "Webinars",
      date: "Dec 28, 2024",
      description: "Learn advanced React patterns and best practices from industry experts."
    },
    {
      title: "AI/ML Hackathon 2024",
      type: "Hackathons", 
      date: "Jan 15, 2025",
      description: "48-hour intensive hackathon focusing on artificial intelligence solutions."
    },
    {
      title: "Frontend Developer Internship",
      type: "Internships",
      date: "Ongoing",
      description: "3-month paid internship opportunity with top tech companies."
    },
    {
      title: "Mobile App Development",
      type: "Freelance",
      date: "Dec 30, 2024",
      description: "Freelance project opportunity for building mobile applications."
    },
    {
      title: "DevOps Masterclass",
      type: "Webinars",
      date: "Jan 5, 2025",
      description: "Comprehensive guide to modern DevOps practices and tools."
    },
    {
      title: "Startup Pitch Competition",
      type: "Hackathons",
      date: "Feb 10, 2025",
      description: "Present your startup idea to a panel of investors and industry experts."
    }
  ];

  const filteredEvents = activeFilter === "All" 
    ? events 
    : events.filter(event => event.type === activeFilter);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-s2p-dark-plum mb-4">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-600">
            Join our events to enhance your skills and connect with professionals
          </p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-2">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-s2p-primary text-white shadow-purple"
                  : "border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
              }`}
            >
              {filter}
            </Button>
          ))}
        </div>
        
        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift animate-fade-in border border-s2p-lavender/30"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-s2p-dark-plum text-xl mb-2">
                  {event.title}
                </h3>
                <span className="bg-s2p-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  {event.type}
                </span>
              </div>
              
              <p className="text-s2p-primary font-medium mb-3">
                📅 {event.date}
              </p>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                {event.description}
              </p>
              
              <Button
                className="w-full bg-s2p-primary hover:bg-s2p-medium text-white"
              >
                Register Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
