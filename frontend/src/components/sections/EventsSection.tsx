import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { useEffect, useState, useContext } from "react";
import { Calendar } from "lucide-react";
import { useNavigate, useInRouterContext } from "react-router-dom";
import { UserContext } from "@/context/UserContext";
import { Button } from "@/components/ui/button";

const JOIN_US_SECTION_ID = "join-us";

interface EventType {
  _id?: string;
  title: string;
  type: string;
  date: string;
  description: string;
  registrations?: number;
  registered?: string[];
  maxParticipants?: number;
}

const EventsSection = () => {
  const inRouter = useInRouterContext();
  console.log("[EventsSection] In router context:", inRouter);
  const [activeFilter, setActiveFilter] = useState("All");
  const [events, setEvents] = useState<EventType[]>([]);
  const { user, reloadUser } = useContext(UserContext) as any;
  const navigate = useNavigate();
  const [registering, setRegistering] = useState<string | null>(null);

  // Dynamically generate filters from event types in the fetched events
  const eventTypes = Array.from(
    new Set(events.map((ev) => ev.type).filter(Boolean))
  );
  const filters = ["All", ...eventTypes];

  const [showLoginMsg, setShowLoginMsg] = useState(false);
  const [showRoleMsg, setShowRoleMsg] = useState(false);
  useEffect(() => {
    fetch(`/api/admin/events`)
      .then((res) => res.json())
      .then((data) => {
        // Map backend fields to frontend fields
        const mapped = Array.isArray(data)
          ? data
              .filter((ev) => ev.featured === true)
              .map((ev) => ({
                _id: ev._id,
                title: ev.eventTitle || ev.title || "",
                type: ev.eventType || ev.type || "",
                date: ev.startDate
                  ? new Date(ev.startDate).toLocaleDateString()
                  : ev.date || "",
                description: ev.description || "",
                registrations: ev.registrations || 0,
                registered: ev.registered || [],
                maxParticipants: ev.maxParticipants || 0,
              }))
          : [];
        setEvents(mapped);
      })
      .catch((err) => console.error("Failed to fetch events:", err));
  }, []);

  const { showAlert } = useGlobalAlert();
  const handleRegisterClick = async (e: React.MouseEvent, event: EventType) => {
    e.preventDefault();
    setShowLoginMsg(false);
    setShowRoleMsg(false);
    // 1. Check if user is logged in
    if (!user || !user._id) {
      showAlert(
        "Please login to your s2p student account before registering for this event.",
        {
          confirmText: "Login",
          cancelText: "Cancel",
          onConfirm: () => {
            window.location.href = "/login";
          },
        }
      );
      return;
    }
    // 2. Check if user is a student
    if (user.role !== "student") {
      setShowRoleMsg(true);
      setTimeout(() => {
        const msg = document.getElementById("s2p-role-msg");
        if (msg) msg.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
      return;
    }
    // Show confirmation modal before registration
    showAlert("Do you want to register for this event?", {
      onConfirm: () => {
        window.location.href = "/student/explore-events";
      },
      confirmText: "Register",
      cancelText: "Cancel",
    });
  };

  const handleJoinClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const joinSection = document.getElementById(JOIN_US_SECTION_ID);
    if (joinSection) {
      joinSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = `#${JOIN_US_SECTION_ID}`;
    }
  };

  const filteredEvents =
    activeFilter === "All"
      ? events
      : events.filter((event) => event.type === activeFilter);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-s2p-dark-plum mb-4">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-600">
            Join our events to enhance your skills and connect with
            professionals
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
          {filteredEvents.slice(0, 3).map((event, index) => (
            <div
              key={event._id || index}
              className="flex flex-col bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift animate-fade-in border border-s2p-lavender/30 h-full"
              style={{ minHeight: "350px" }}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-s2p-dark-plum text-xl mb-2">
                  {event.title}
                </h3>
                <span className="bg-s2p-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  {event.type}
                </span>
              </div>
              <p className="text-s2p-primary font-medium mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 inline-block mr-1" />
                {event.date}
              </p>
              <p className="text-gray-700 mb-6 text-sm line-clamp-4">
                {event.description}
              </p>
              <div className="mt-auto">
                <button
                  className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-2 px-4 rounded disabled:opacity-50"
                  onClick={(e) => handleRegisterClick(e, event)}
                  type="button"
                >
                  Register Now
                </button>
                {event.registrations !== undefined &&
                  event.maxParticipants !== undefined && (
                    <div className="text-xs text-gray-500 mt-2">
                      {event.registrations} / {event.maxParticipants} registered
                    </div>
                  )}
              </div>
            </div>
          ))}
        </div>
        {/* Only show login/role messages if not logged in as student */}
        {showLoginMsg && (!user || user.role !== "student") && (
          <div
            id="s2p-login-msg"
            className="relative mt-10 mx-auto max-w-xl bg-yellow-50 border border-yellow-300 text-yellow-900 rounded-xl p-6 text-center text-base shadow"
          >
            <button
              aria-label="Close"
              onClick={() => setShowLoginMsg(false)}
              className="absolute top-2 right-3 text-xl text-yellow-900 hover:text-s2p-primary font-bold focus:outline-none"
              style={{ lineHeight: 1 }}
            >
              &times;
            </button>
            Please login to your s2p student account before registering for this
            event.
            <br />
            If you don't have a student account{" "}
            <button
              onClick={handleJoinClick}
              className="text-s2p-primary underline font-semibold hover:text-s2p-dark-plum"
            >
              click here
            </button>{" "}
            to register.
          </div>
        )}
        {showRoleMsg && (!user || user.role !== "student") && (
          <div
            id="s2p-role-msg"
            className="relative mt-10 mx-auto max-w-xl bg-yellow-50 border border-yellow-300 text-yellow-900 rounded-xl p-6 text-center text-base shadow"
          >
            <button
              aria-label="Close"
              onClick={() => setShowRoleMsg(false)}
              className="absolute top-2 right-3 text-xl text-yellow-900 hover:text-s2p-primary font-bold focus:outline-none"
              style={{ lineHeight: 1 }}
            >
              &times;
            </button>
            Only students can register for events.
          </div>
        )}
      </div>
      {/* More arrow button to Events page (only if not logged in) */}
      {!user && (
        <div className="flex justify-end mt-8">
          <button
            onClick={() => navigate("/Events")}
            className="flex items-center gap-3 text-s2p-primary hover:text-s2p-dark-plum font-semibold text-lg px-6 py-3 rounded-full transition-colors group"
            aria-label="See more events"
          >
            More
            <svg
              className="w-7 h-7 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
};

export default EventsSection;
