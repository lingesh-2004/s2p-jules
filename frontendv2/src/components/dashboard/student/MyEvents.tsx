
import { Button } from "@/components/ui/button";

const MyEvents = () => {
  const registeredEvents = [
    {
      title: "Advanced React Patterns Workshop",
      type: "Workshop",
      date: "Dec 30, 2024",
      time: "2:00 PM - 5:00 PM",
      status: "Confirmed",
      mentor: "Dr. Sarah Williams"
    },
    {
      title: "AI/ML Hackathon 2024",
      type: "Hackathon",
      date: "Jan 15, 2025",
      time: "9:00 AM - 6:00 PM",
      status: "Confirmed",
      mentor: "Multiple Mentors"
    },
    {
      title: "Career Development Webinar",
      type: "Webinar",
      date: "Jan 5, 2025",
      time: "7:00 PM - 8:30 PM",
      status: "Waitlist",
      mentor: "Michael Chen"
    }
  ];

  const pastEvents = [
    {
      title: "JavaScript Fundamentals",
      type: "Workshop",
      date: "Dec 15, 2024",
      completion: "Completed",
      certificate: true
    },
    {
      title: "UI/UX Design Basics",
      type: "Webinar",
      date: "Dec 10, 2024",
      completion: "Completed",
      certificate: true
    },
    {
      title: "Database Design Workshop",
      type: "Workshop",
      date: "Nov 28, 2024",
      completion: "Completed",
      certificate: false
    }
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-s2p-dark-plum">My Events</h2>
      
      {/* Upcoming Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">Upcoming Events</h3>
        <div className="space-y-4">
          {registeredEvents.map((event, index) => (
            <div key={index} className="border border-s2p-lavender/30 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-s2p-dark-plum">{event.title}</h4>
                  <p className="text-s2p-primary font-medium">{event.type}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  event.status === 'Confirmed' 
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {event.status}
                </span>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                  <span className="text-gray-600 text-sm">Date:</span>
                  <div className="font-medium">{event.date}</div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Time:</span>
                  <div className="font-medium">{event.time}</div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Mentor:</span>
                  <div className="font-medium">{event.mentor}</div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button size="sm" className="bg-s2p-primary hover:bg-s2p-medium">
                  Join Event
                </Button>
                <Button size="sm" variant="outline" className="border-s2p-primary text-s2p-primary">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                  Cancel
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Past Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">Past Events</h3>
        <div className="space-y-4">
          {pastEvents.map((event, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-gray-700">{event.title}</h4>
                  <p className="text-gray-500">{event.type}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">{event.date}</div>
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {event.completion}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  {event.certificate ? (
                    <>
                      <span className="text-green-600">🏆</span>
                      <span className="text-green-600 font-medium">Certificate Earned</span>
                    </>
                  ) : (
                    <span className="text-gray-500">No certificate available</span>
                  )}
                </div>
                
                {event.certificate && (
                  <Button size="sm" variant="outline" className="border-green-300 text-green-600">
                    Download Certificate
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyEvents;
