
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ExploreEvents = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  
  const eventTypes = ["All", "Webinars", "Workshops", "Hackathons", "Internships"];
  
  const events = [
    {
      title: "Python for Data Science",
      type: "Workshop",
      date: "Jan 8, 2025",
      time: "10:00 AM - 1:00 PM",
      mentor: "Dr. Lisa Chen",
      spots: 25,
      registered: 18,
      difficulty: "Intermediate",
      duration: "3 hours"
    },
    {
      title: "Mobile App Development Bootcamp",
      type: "Workshop",
      date: "Jan 12, 2025",
      time: "9:00 AM - 5:00 PM",
      mentor: "Robert Kim",
      spots: 20,
      registered: 15,
      difficulty: "Beginner",
      duration: "8 hours"
    },
    {
      title: "Blockchain Technology Webinar",
      type: "Webinar",
      date: "Jan 10, 2025",
      time: "7:00 PM - 8:30 PM",
      mentor: "Alex Johnson",
      spots: 100,
      registered: 67,
      difficulty: "Beginner",
      duration: "1.5 hours"
    },
    {
      title: "Full-Stack Development Hackathon",
      type: "Hackathon",
      date: "Jan 20-22, 2025",
      time: "48 Hours",
      mentor: "Multiple Mentors",
      spots: 50,
      registered: 42,
      difficulty: "Advanced",
      duration: "48 hours"
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "All" || event.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">Explore Events</h2>
        
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="mb-4">
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="rounded-xl"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {eventTypes.map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(type)}
                className={`rounded-full ${
                  selectedType === type
                    ? "bg-s2p-primary text-white"
                    : "border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
                }`}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Events Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredEvents.map((event, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover-lift">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-s2p-dark-plum mb-2">{event.title}</h3>
                <p className="text-s2p-primary font-medium">{event.type}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(event.difficulty)}`}>
                {event.difficulty}
              </span>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Date:</span>
                  <div className="font-medium">{event.date}</div>
                </div>
                <div>
                  <span className="text-gray-600">Duration:</span>
                  <div className="font-medium">{event.duration}</div>
                </div>
                <div>
                  <span className="text-gray-600">Time:</span>
                  <div className="font-medium">{event.time}</div>
                </div>
                <div>
                  <span className="text-gray-600">Mentor:</span>
                  <div className="font-medium">{event.mentor}</div>
                </div>
              </div>
            </div>
            
            {/* Registration Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Registration Progress</span>
                <span className="font-medium">{event.registered}/{event.spots} spots</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-s2p-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(event.registered / event.spots) * 100}%` }}
                />
              </div>
            </div>
            
            <div className="flex space-x-3">
              <Button 
                className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
                disabled={event.registered >= event.spots}
              >
                {event.registered >= event.spots ? 'Full' : 'Register'}
              </Button>
              <Button variant="outline" className="flex-1 border-s2p-primary text-s2p-primary">
                Learn More
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreEvents;
