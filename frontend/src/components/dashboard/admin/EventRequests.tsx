import { Check, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const EventRequests = () => {
  // Helper to format legacy duration object
  const formatLegacyDuration = (duration) => {
    if (!duration || typeof duration !== 'object') return null;
    const parts = [];
    if (duration.months) parts.push(`${duration.months} month${duration.months > 1 ? 's' : ''}`);
    if (duration.weeks) parts.push(`${duration.weeks} week${duration.weeks > 1 ? 's' : ''}`);
    if (duration.days) parts.push(`${duration.days} day${duration.days > 1 ? 's' : ''}`);
    if (duration.hours) parts.push(`${duration.hours} hour${duration.hours > 1 ? 's' : ''}`);
    if (duration.minutes) parts.push(`${duration.minutes} min${duration.minutes > 1 ? 's' : ''}`);
    return parts.length ? parts.join(', ') : null;
  };

  // Helper to format duration from start/end time
  const formatTimeDuration = (startTime, endTime) => {
    if (!startTime || !endTime) return null;
    // Parse times (assume 'HH:mm' format)
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    if (isNaN(startH) || isNaN(startM) || isNaN(endH) || isNaN(endM)) return null;
    let start = startH * 60 + startM;
    let end = endH * 60 + endM;
    // Handle overnight events
    if (end < start) end += 24 * 60;
    const diff = end - start;
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    const parts = [];
    if (hours) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
    if (minutes) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
    return parts.length ? parts.join(', ') : null;
  };

  // Unified duration display
  const getEventDuration = (request) => {
    // Legacy object
    const legacy = formatLegacyDuration(request.duration);
    if (legacy) return legacy;
    // If duration is a number (old format)
    if (typeof request.duration === 'number' && !isNaN(request.duration)) {
      const hours = Math.floor(request.duration / 60);
      const minutes = request.duration % 60;
      const parts = [];
      if (hours) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
      if (minutes) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
      return parts.length ? parts.join(', ') : null;
    }
    // If duration is a string and can be parsed as a number
    if (typeof request.duration === 'string' && request.duration.trim() !== '') {
      const num = Number(request.duration);
      if (!isNaN(num)) {
        const hours = Math.floor(num / 60);
        const minutes = num % 60;
        const parts = [];
        if (hours) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
        if (minutes) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
        return parts.length ? parts.join(', ') : null;
      }
    }
    // New format: calculate from start/end time
    const timeBased = formatTimeDuration(request.startTime, request.endTime);
    return timeBased || '-';
  };
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`/api/admin/event-requests`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.statusText)))
      .then((data) => {
        setEventRequests(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load event requests.");
        setLoading(false);
      });
  }, []);
  // Helper functions for color classes
  const getTypeColor = (type: string) => {
    switch (type) {
      case "Workshop":
        return "bg-s2p-pale text-s2p-primary";
      case "Webinar":
        return "bg-blue-100 text-blue-800";
      case "Competition":
        return "bg-orange-100 text-orange-800";
      case "Bootcamp":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending Review":
        return "bg-yellow-100 text-yellow-800";
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Under Review":
        return "bg-blue-100 text-blue-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  const [eventRequests, setEventRequests] = useState([]);
  // Get admin email from localStorage
  const adminEmail = localStorage.getItem("adminEmail");

  if (loading) {
    return (
      <div className="text-center py-10 text-lg text-gray-500">
        Loading event requests...
      </div>
    );
  }
  if (error) {
    return (
      <div className="text-center py-10 text-lg text-red-500">{error}</div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-s2p-dark-plum">
            Event Requests
          </h2>
          <p className="text-gray-600 mt-2">
            Review and approve mentor-submitted event proposals
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-red-500">
            {eventRequests.length}
          </div>
          <div className="text-sm text-gray-600">Pending Requests</div>
        </div>
      </div>

      {/* Event Requests */}
      <div className="space-y-6">
        {eventRequests.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            No pending event requests found.
          </div>
        ) : (
          eventRequests.map((request: any) => (
            <div
              key={request._id || request.id}
              className="bg-white rounded-2xl p-8 shadow-lg max-w-5xl mx-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-s2p-dark-plum">
                      {request.title}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(
                        request.type
                      )}`}
                    >
                      {request.type}
                    </span>
                  </div>
                  <p className="text-gray-600">
                    Requested by{" "}
                    <span className="font-medium">{request.mentorName}</span>
                  </p>
                  <p className="text-gray-500 text-sm">
                    Submitted on{" "}
                    {new Date(request.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                      request.status
                    )}`}
                  >
                    {request.status}
                  </span>
                </div>
              </div>

              {/* Event Details Grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-6">
                <div className="space-y-4">
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">
                      Event Details
                    </h4>
                    <div className="space-y-1 text-sm">
                      <div>
                        <span className="text-gray-600">Date:</span>{" "}
                        <span className="font-medium">
                          {request.startDate ? new Date(request.startDate).toLocaleDateString() : "-"}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Start Time:</span>{" "}
                        <span className="font-medium">
                          {request.startTime && request.startTime.trim() !== "" ? request.startTime : "-"}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">End Time:</span>{" "}
                        <span className="font-medium">
                          {request.endTime && request.endTime.trim() !== "" ? request.endTime : "-"}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Duration:</span>{" "}
                        <span className="font-medium">{getEventDuration(request)}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Expected Attendees:
                        </span>{" "}
                        <span className="font-medium">
                          {request.maxParticipants}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">
                      Mentor Contact
                    </h4>
                    <p className="text-gray-700 text-sm">
                      {request.mentorEmail}
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">
                      Requirements
                    </h4>
                    <p className="text-gray-700 text-sm">
                      {request.requirements}
                    </p>
                  </div>
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">
                      Certification
                    </h4>
                    <span
                      className={
                        request.certificate
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {request.certificate ? "Yes" : "No"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="font-semibold text-s2p-dark-plum mb-2">
                  Event Description
                </h4>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-xl leading-relaxed">
                  {request.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-6 border-t">
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={async () => {
                    if (!adminEmail || !adminEmail.trim()) {
                      console.warn(
                        "Admin email is missing! Please ensure adminEmail is set in localStorage."
                      );
                    }
                    console.log("Sending adminEmail:", adminEmail);
                    try {
                      const res = await fetch(
                        `/api/admin/event-requests/${request._id}/approve`,
                        {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            adminEmail,
                            mentorEmail: request.mentorEmail,
                          }),
                        }
                      );
                      if (res.ok) {
                        setEventRequests((prev) =>
                          prev.filter((ev: any) => ev._id !== request._id)
                        );
                      }
                    } catch {}
                  }}
                >
                  <Check className="inline w-4 h-4 text-green-600 mr-1" />{" "}
                  Approve
                </Button>
                <Button
                  variant="outline"
                  className="border-red-500 text-red-600 hover:bg-red-50"
                  onClick={async () => {
                    if (!adminEmail || !adminEmail.trim()) {
                      console.warn(
                        "Admin email is missing! Please ensure adminEmail is set in localStorage."
                      );
                    }
                    console.log("Sending adminEmail:", adminEmail);
                    try {
                      // Reject the event request
                      const res = await fetch(
                        `/api/admin/event-requests/${request._id}/reject`,
                        {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            adminEmail,
                            mentorEmail: request.mentorEmail,
                          }),
                        }
                      );
                      if (res.ok) {
                        // Update status in UI (optional: remove from list or mark as rejected)
                        setEventRequests((prev) =>
                          prev.filter((ev: any) => ev._id !== request._id)
                        );
                        // Create notification for mentor
                        await fetch(`/api/notifications`, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            type: "event-request-rejected",
                            from: adminEmail,
                            to: request.mentorEmail,
                            message: `Your event request "${request.title}" has been rejected by the admin.`,
                            eventId: request._id,
                          }),
                        });
                      }
                    } catch {}
                  }}
                >
                  <X className="inline w-4 h-4 text-red-600 mr-1" /> Reject
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Stats */}
      {/* You may want to fetch and calculate these stats from the backend in the future */}
    </div>
  );
};

export default EventRequests;
