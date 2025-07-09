
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AllEvents = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  
  const statusOptions = ["All", "Active", "Upcoming", "Completed", "Cancelled"];

  const events = [
    {
      id: 1,
      title: "Advanced React Patterns Workshop",
      type: "Workshop",
      mentor: "Dr. Sarah Williams",
      date: "Dec 30, 2024",
      registered: 18,
      capacity: 25,
      status: "Active",
      priority: "High"
    },
    {
      id: 2,
      title: "AI/ML Hackathon 2024",
      type: "Hackathon",
      mentor: "Multiple Mentors",
      date: "Jan 15, 2025",
      registered: 42,
      capacity: 50,
      status: "Upcoming",
      priority: "High"
    },
    {
      id: 3,
      title: "JavaScript Fundamentals",
      type: "Workshop",
      mentor: "Michael Chen",
      date: "Dec 15, 2024",
      registered: 22,
      capacity: 25,
      status: "Completed",
      priority: "Medium"
    },
    {
      id: 4,
      title: "Career Development Webinar",
      type: "Webinar",
      mentor: "Emily Rodriguez",
      date: "Jan 5, 2025",
      registered: 67,
      capacity: 100,
      status: "Active",
      priority: "Medium"
    },
    {
      id: 5,
      title: "Database Design Workshop",
      type: "Workshop",
      mentor: "Dr. Alex Kumar",
      date: "Nov 28, 2024",
      registered: 18,
      capacity: 20,
      status: "Completed",
      priority: "Low"
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.mentor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || event.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Upcoming': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-gray-100 text-gray-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">All Events</h2>
        <Button className="bg-red-500 hover:bg-red-600">
          Add New Event
        </Button>
      </div>
      
      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <Input
            placeholder="Search events by title or mentor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-xl"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full ${
                statusFilter === status
                  ? "bg-red-500 text-white"
                  : "border-red-500 text-red-500 hover:bg-red-50"
              }`}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Events Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Event</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Mentor</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Date</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Registration</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Priority</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEvents.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-bold text-s2p-dark-plum">{event.title}</div>
                      <div className="text-sm text-gray-500">{event.type}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{event.mentor}</td>
                  <td className="px-6 py-4 text-gray-700">{event.date}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-medium">{event.registered}/{event.capacity}</div>
                      <div className="text-gray-500">
                        {Math.round((event.registered / event.capacity) * 100)}% full
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(event.priority)}`}>
                      {event.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-blue-300 text-blue-600">
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-600">
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">8</div>
          <div className="text-gray-600">Active Events</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">12</div>
          <div className="text-gray-600">Upcoming Events</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-gray-600 mb-2">27</div>
          <div className="text-gray-600">Completed Events</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">2</div>
          <div className="text-gray-600">Cancelled Events</div>
        </div>
      </div>
    </div>
  );
};

export default AllEvents;
