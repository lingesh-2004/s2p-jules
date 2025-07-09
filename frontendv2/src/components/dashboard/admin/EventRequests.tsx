
import { Button } from "@/components/ui/button";

const EventRequests = () => {
  const eventRequests = [
    {
      id: 1,
      title: "Advanced Machine Learning Workshop",
      requestedBy: "Dr. Emily Rodriguez",
      mentorEmail: "emily.rodriguez@apple.com",
      type: "Workshop",
      proposedDate: "Jan 15, 2025",
      duration: "4 hours",
      expectedAttendees: 30,
      description: "Deep dive into advanced ML algorithms including neural networks, ensemble methods, and model optimization techniques.",
      requirements: "Python programming knowledge, basic ML understanding",
      requestDate: "Dec 20, 2024",
      status: "Pending Review",
      priority: "High"
    },
    {
      id: 2,
      title: "Startup Pitch Competition",
      requestedBy: "Michael Chen",
      mentorEmail: "michael.chen@microsoft.com",
      type: "Competition",
      proposedDate: "Feb 10, 2025",
      duration: "Full Day",
      expectedAttendees: 50,
      description: "Students present their startup ideas to a panel of industry experts and investors for feedback and potential funding.",
      requirements: "Business plan preparation, presentation skills",
      requestDate: "Dec 18, 2024",
      status: "Approved",
      priority: "Medium"
    },
    {
      id: 3,
      title: "Cloud Computing Certification Prep",
      requestedBy: "James Wilson",
      mentorEmail: "james.wilson@amazon.com",
      type: "Bootcamp",
      proposedDate: "Jan 20-22, 2025",
      duration: "3 Days",
      expectedAttendees: 25,
      description: "Intensive preparation course for AWS certification covering cloud fundamentals, architecture, and best practices.",
      requirements: "Basic IT knowledge, dedication to intensive study",
      requestDate: "Dec 15, 2024",
      status: "Under Review",
      priority: "High"
    },
    {
      id: 4,
      title: "UI/UX Design Fundamentals",
      requestedBy: "Sarah Kim",
      mentorEmail: "sarah.kim@figma.com",
      type: "Webinar",
      proposedDate: "Jan 8, 2025",
      duration: "2 hours",
      expectedAttendees: 75,
      description: "Introduction to user interface and experience design principles, tools, and best practices for beginners.",
      requirements: "No prior design experience needed",
      requestDate: "Dec 12, 2024",
      status: "Rejected",
      priority: "Low"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending Review': return 'bg-yellow-100 text-yellow-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'Under Review': return 'bg-blue-100 text-blue-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Workshop': return 'bg-s2p-pale text-s2p-primary';
      case 'Webinar': return 'bg-blue-100 text-blue-800';
      case 'Competition': return 'bg-orange-100 text-orange-800';
      case 'Bootcamp': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-s2p-dark-plum">Event Requests</h2>
          <p className="text-gray-600 mt-2">Review and approve mentor-submitted event proposals</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-red-500">{eventRequests.length}</div>
          <div className="text-sm text-gray-600">Pending Requests</div>
        </div>
      </div>
      
      {/* Event Requests */}
      <div className="space-y-6">
        {eventRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-s2p-dark-plum">{request.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(request.type)}`}>
                    {request.type}
                  </span>
                </div>
                <p className="text-gray-600">Requested by <span className="font-medium">{request.requestedBy}</span></p>
                <p className="text-gray-500 text-sm">Submitted on {request.requestDate}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(request.priority)}`}>
                  {request.priority} Priority
                </span>
              </div>
            </div>
            
            {/* Event Details Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Event Details</h4>
                  <div className="space-y-1 text-sm">
                    <div><span className="text-gray-600">Date:</span> <span className="font-medium">{request.proposedDate}</span></div>
                    <div><span className="text-gray-600">Duration:</span> <span className="font-medium">{request.duration}</span></div>
                    <div><span className="text-gray-600">Expected Attendees:</span> <span className="font-medium">{request.expectedAttendees}</span></div>
                  </div>
                </div>
                
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Mentor Contact</h4>
                  <p className="text-gray-700 text-sm">{request.mentorEmail}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Requirements</h4>
                  <p className="text-gray-700 text-sm">{request.requirements}</p>
                </div>
              </div>
            </div>
            
            {/* Description */}
            <div className="mb-6">
              <h4 className="font-semibold text-s2p-dark-plum mb-2">Event Description</h4>
              <p className="text-gray-700 bg-gray-50 p-4 rounded-xl leading-relaxed">
                {request.description}
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-4 pt-6 border-t">
              {request.status === 'Pending Review' && (
                <>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    ✅ Approve Event
                  </Button>
                  <Button variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-50">
                    📝 Request Changes
                  </Button>
                  <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50">
                    ❌ Reject
                  </Button>
                </>
              )}
              
              {request.status === 'Under Review' && (
                <>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    📞 Schedule Discussion
                  </Button>
                  <Button variant="outline" className="border-green-500 text-green-600">
                    ✅ Approve
                  </Button>
                </>
              )}
              
              {request.status === 'Approved' && (
                <Button className="bg-s2p-primary hover:bg-s2p-medium text-white">
                  📋 View Event Details
                </Button>
              )}
              
              <Button variant="outline" className="border-gray-400 text-gray-600 hover:bg-gray-50">
                💬 Message Mentor
              </Button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">15</div>
          <div className="text-gray-600">Pending Review</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">42</div>
          <div className="text-gray-600">Approved</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">8</div>
          <div className="text-gray-600">Under Review</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">12</div>
          <div className="text-gray-600">Rejected</div>
        </div>
      </div>
    </div>
  );
};

export default EventRequests;
