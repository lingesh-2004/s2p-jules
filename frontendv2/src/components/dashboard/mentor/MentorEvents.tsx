
import { Button } from "@/components/ui/button";

const MentorEvents = () => {
  const myEvents = [
    {
      title: "Advanced React Patterns Workshop",
      type: "Workshop",
      date: "Dec 30, 2024",
      time: "2:00 PM - 5:00 PM",
      registered: 18,
      capacity: 25,
      status: "Active",
      revenue: "$450"
    },
    {
      title: "JavaScript Best Practices Webinar",
      type: "Webinar",
      date: "Jan 8, 2025",
      time: "7:00 PM - 8:30 PM",
      registered: 67,
      capacity: 100,
      status: "Active",
      revenue: "$335"
    },
    {
      title: "Full-Stack Development Bootcamp",
      type: "Bootcamp",
      date: "Jan 15-17, 2025",
      time: "3 Days",
      registered: 12,
      capacity: 15,
      status: "Active",
      revenue: "$1,800"
    }
  ];

  const pastEvents = [
    {
      title: "Node.js Fundamentals",
      type: "Workshop",
      date: "Dec 15, 2024",
      attended: 22,
      capacity: 25,
      rating: 4.8,
      revenue: "$550"
    },
    {
      title: "Database Design Principles",
      type: "Webinar",
      date: "Dec 5, 2024",
      attended: 85,
      capacity: 100,
      rating: 4.9,
      revenue: "$425"
    },
    {
      title: "API Development Workshop",
      type: "Workshop",
      date: "Nov 28, 2024",
      attended: 18,
      capacity: 20,
      rating: 4.7,
      revenue: "$360"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">My Events</h2>
        <Button className="bg-s2p-primary hover:bg-s2p-medium">
          Create New Event
        </Button>
      </div>
      
      {/* Event Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-s2p-pale to-s2p-lavender p-6 rounded-2xl">
          <div className="text-3xl text-s2p-primary mb-2">3</div>
          <div className="text-s2p-dark-plum font-semibold">Active Events</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
          <div className="text-3xl text-green-600 mb-2">97</div>
          <div className="text-green-800 font-semibold">Total Registered</div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
          <div className="text-3xl text-blue-600 mb-2">8</div>
          <div className="text-blue-800 font-semibold">Events Created</div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl">
          <div className="text-3xl text-orange-600 mb-2">$3.9K</div>
          <div className="text-orange-800 font-semibold">Total Revenue</div>
        </div>
      </div>
      
      {/* Active Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">Active Events</h3>
        <div className="space-y-4">
          {myEvents.map((event, index) => (
            <div key={index} className="border border-s2p-lavender/30 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-s2p-dark-plum">{event.title}</h4>
                  <p className="text-s2p-primary font-medium">{event.type}</p>
                </div>
                <div className="text-right">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {event.status}
                  </span>
                  <div className="text-s2p-primary font-bold mt-1">{event.revenue}</div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-4 gap-4 mb-4">
                <div>
                  <span className="text-gray-600 text-sm">Date:</span>
                  <div className="font-medium">{event.date}</div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Time:</span>
                  <div className="font-medium">{event.time}</div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Registered:</span>
                  <div className="font-medium">{event.registered}/{event.capacity}</div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Fill Rate:</span>  
                  <div className="font-medium">{Math.round((event.registered / event.capacity) * 100)}%</div>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-s2p-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button size="sm" className="bg-s2p-primary hover:bg-s2p-medium">
                  Manage
                </Button>
                <Button size="sm" variant="outline" className="border-s2p-primary text-s2p-primary">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="border-blue-300 text-blue-600">
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="border-red-300 text-red-600">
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
                  <div className="text-green-600 font-bold">{event.revenue}</div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-4 gap-4 mb-4">
                <div>
                  <span className="text-gray-600 text-sm">Attended:</span>
                  <div className="font-medium">{event.attended}/{event.capacity}</div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Attendance:</span>
                  <div className="font-medium">{Math.round((event.attended / event.capacity) * 100)}%</div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Rating:</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">⭐</span>
                    <span className="font-medium">{event.rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                  View Analytics
                </Button>
                <Button size="sm" variant="outline" className="border-blue-300 text-blue-600">
                  Download Report
                </Button>
                <Button size="sm" variant="outline" className="border-s2p-primary text-s2p-primary">
                  Recreate Event
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MentorEvents;
