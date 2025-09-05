import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { useContext, useState } from "react";
import { useQuery } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserContext } from "@/context/UserContext";

const ExploreEvents = () => {
  // Removed unused useEffect
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [events, setEvents] = useState([]); // for local updates only
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEvent, setModalEvent] = useState(null);
  const { user } = useContext(UserContext);
  const { showAlert } = useGlobalAlert();

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit] = useState(6); // events per page
  // totalPages will come from query data

  const eventTypes = [
    "All",
    "Webinar",
    "Workshop",
    "Bootcamp",
    "Hackathon",
    "Internship",
  ];

  // React Query for events
  const {
    data: eventsData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["events", page, limit],
    queryFn: async () => {
      const res = await fetch(`/api/admin/events?page=${page}&limit=${limit}`);
      if (!res.ok) return { events: [], totalPages: 1 };
      return res.json();
    }
  });

  // Use events from query, fallback to local for instant updates
  const typedEventsData = eventsData as { events: any[]; totalPages: number } | undefined;
  const eventsList = events.length > 0 ? events : (typedEventsData?.events || []);
  const totalPages = typedEventsData?.totalPages || 1;

  const filteredEvents = eventsList.filter((event) => {
    // Only show events with status 'active'
    if (
      event.status !== "active" ||
      event.status === "pending approval" ||
      event.status === "cancelled" ||
      event.status === "completed"
    )
      return false;
    const matchesSearch = event.eventTitle
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType =
      selectedType === "All" || event.eventType === selectedType;
    return matchesSearch && matchesType;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleRegister = async (event) => {
    if (!user?.email) {
      showAlert("You must be logged in to register for an event.");
      return;
    }
    try {
      const res = await fetch(`/api/admin/events/${event._id}/register`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      });
      if (!res.ok) throw new Error("Failed to register for event");
      // Update local state for instant feedback
      setEvents((prev) =>
        prev.map((ev) =>
          ev._id === event._id
            ? {
                ...ev,
                registrations: (ev.registrations || 0) + 1,
                registered: [...(ev.registered || []), user.email],
              }
            : ev
        )
      );
  // Optionally refetch events from server
  refetch();
    } catch (err) {
      showAlert(err.message || "Error registering for event");
    }
  };

  // Helper to format duration object
  // Helper to format legacy duration object
  const formatLegacyDuration = (duration) => {
  if (!duration || typeof duration !== 'object') return null;
  const parts = [];
  if (duration.months) parts.push(`${duration.months} month${duration.months > 1 ? 's' : ''}`);
  if (duration.weeks) parts.push(`${duration.weeks} week${duration.weeks > 1 ? 's' : ''}`);
  if (duration.days) parts.push(`${duration.days} day${duration.days > 1 ? 's' : ''}`);
  if (duration.hours && Number(duration.hours) !== 0) parts.push(`${duration.hours} hour${duration.hours > 1 ? 's' : ''}`);
  if (duration.minutes && Number(duration.minutes) !== 0) parts.push(`${duration.minutes} min${duration.minutes > 1 ? 's' : ''}`);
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
  if (hours !== 0) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
  if (minutes !== 0) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
  return parts.length ? parts.join(', ') : null;
  };

  // Unified duration display
  const getEventDuration = (event) => {
    const legacy = formatLegacyDuration(event.duration);
    if (legacy) return legacy;
    const timeBased = formatTimeDuration(event.startTime, event.endTime);
    return timeBased || '-';
  };

  // Pagination controls
  const handlePrevPage = () => setPage((p) => Math.max(1, p - 1));
  const handleNextPage = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">
          Explore Events
        </h2>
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
      {isLoading ? (
          <div className="col-span-2 text-center text-lg text-gray-500">
            Loading events...
          </div>
      ) : isError ? (
          <div className="col-span-2 text-center text-lg text-red-500">
            Error loading events.
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="col-span-2 text-center text-lg text-gray-500">
            No events found.
          </div>
        ) : (
          filteredEvents.map((event, index) => (
            <div
              key={event._id || index}
              className="bg-white rounded-2xl p-6 shadow-lg hover-lift"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-s2p-dark-plum mb-2">
                    {event.eventTitle}
                  </h3>
                  <p className="text-s2p-primary font-medium">
                    {event.eventType}
                  </p>
                </div>
                {/* Difficulty not in backend, so skip or use status color */}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
                    event.status === "active"
                      ? "Beginner"
                      : event.status === "completed"
                      ? "Advanced"
                      : "Intermediate"
                  )}`}
                >
                  {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                </span>
              </div>
              <div className="space-y-3 mb-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <div className="font-medium">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString()
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <div className="font-medium">{getEventDuration(event)}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Time:</span>
                    <div className="font-medium">
                {event.startTime && event.endTime
                  ? `${event.startTime} - ${event.endTime}`
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Mentor:</span>
                    <div className="font-medium">{event.hostMentor}</div>
                  </div>
                </div>
              </div>
              {/* Registration Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Registration Progress</span>
                  <span className="font-medium">
                    {event.registrations}/{event.maxParticipants} spots
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-s2p-primary h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${
                        (event.registrations / event.maxParticipants) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
              <div className="flex space-x-3">
                <Button
                  className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
                  disabled={
                    event.status === "completed" ||
                    event.registrations >= event.maxParticipants ||
                    (event.registered && event.registered.includes(user?.email))
                  }
                  onClick={() => handleRegister(event)}
                >
                  {event.status === "completed"
                    ? "Complete"
                    : event.registrations >= event.maxParticipants
                    ? "Full"
                    : event.registered && event.registered.includes(user?.email)
                    ? "Registered"
                    : "Register"}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-s2p-primary text-s2p-primary"
                  onClick={() => {
                    setModalEvent(event);
                    setModalOpen(true);
                  }}
                >
                  Learn More
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-2 mt-8">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrevPage}
          disabled={page === 1}
        >
          Prev
        </Button>
        {Array.from({ length: totalPages }, (_, i) => (
          <Button
            key={i + 1}
            variant={page === i + 1 ? "default" : "outline"}
            size="sm"
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </Button>
        ))}
        <Button
          variant="outline"
          size="sm"
          onClick={handleNextPage}
          disabled={page === totalPages}
        >
          Next
        </Button>
      </div>
      {/* Modal for event details */}
      {modalOpen && modalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-lg">
            <h2 className="text-2xl font-bold text-s2p-dark-plum mb-4">
              {modalEvent.eventTitle}
            </h2>
            <div className="mb-4">
              <span className="font-semibold text-s2p-primary">Type:</span>{" "}
              {modalEvent.eventType}
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">Description:</span>
              <div>{modalEvent.description}</div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">Duration:</span>
              <div>{getEventDuration(modalEvent)}</div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">Time:</span>
              <div>
                {modalEvent.startTime && modalEvent.endTime
                  ? `${modalEvent.startTime} - ${modalEvent.endTime}`
                  : "-"}
              </div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">
                Target Audience:
              </span>
              <div>{modalEvent.targetAudience}</div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">Requirements:</span>
              <div>{modalEvent.requirements}</div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">
                Certification:
              </span>
              <span
                className={
                  modalEvent.certificate
                    ? "text-green-600 font-semibold"
                    : "text-red-600 font-semibold"
                }
              >
                {modalEvent.certificate ? "Provided" : "Not Provided"}
              </span>
            </div>
            <div className="flex justify-end">
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreEvents;
