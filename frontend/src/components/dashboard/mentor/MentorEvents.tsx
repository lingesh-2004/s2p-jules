import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";

import { useUser } from "@/context/UserContext";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import MentorEventEditModal from "./MentorEventEditModal";

// Simple ConfirmModal component
const ConfirmModal = ({
  open,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  error,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-sm w-full">
        <h4 className="text-lg font-bold mb-2">{title}</h4>
        <div className="mb-4">{message}</div>
        {error && <div className="mb-4 text-red-600">{error}</div>}
        <div className="flex justify-end space-x-3">
          <Button variant="outline" onClick={onCancel}>
            {cancelText}
          </Button>
          <Button className="bg-s2p-primary text-white" onClick={onConfirm}>
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};

const MentorEvents = () => {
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
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    if (isNaN(startH) || isNaN(startM) || isNaN(endH) || isNaN(endM)) return null;
    let start = startH * 60 + startM;
    let end = endH * 60 + endM;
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
  const getEventDuration = (event) => {
    const legacy = formatLegacyDuration(event.duration);
    if (legacy) return legacy;
    if (typeof event.duration === 'number' && !isNaN(event.duration)) {
      const hours = Math.floor(event.duration / 60);
      const minutes = event.duration % 60;
      const parts = [];
      if (hours) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
      if (minutes) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
      return parts.length ? parts.join(', ') : null;
    }
    if (typeof event.duration === 'string' && event.duration.trim() !== '') {
      const num = Number(event.duration);
      if (!isNaN(num)) {
        const hours = Math.floor(num / 60);
        const minutes = num % 60;
        const parts = [];
        if (hours) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
        if (minutes) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
        return parts.length ? parts.join(', ') : null;
      }
    }
    const timeBased = formatTimeDuration(event.startTime, event.endTime);
    return timeBased || '-';
  };
  const { showAlert } = useGlobalAlert();
  const { user } = useUser();
  const [activeEvents, setActiveEvents] = useState([]);
  const [pendingEvents, setPendingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [allMentorEvents, setAllMentorEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [rejectedEvents, setRejectedEvents] = useState([]);
  const [cancelledEvents, setCancelledEvents] = useState([]);

  useEffect(() => {
    if (!user?.email) return;
    setLoading(true);
    fetch(`/api/mentors/by-email/${user.email}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(async (mentor) => {
        if (!mentor || !mentor.myevents) {
          setActiveEvents([]);
          setPendingEvents([]);
          setPastEvents([]);
          setAllMentorEvents([]);
          setRejectedEvents([]);
          setCancelledEvents([]);
          return;
        }
        const eventRes = await fetch(`/api/admin/events`);
        let allEvents = eventRes.ok ? await eventRes.json() : [];
        if (allEvents && Array.isArray(allEvents.events)) {
          allEvents = allEvents.events;
        }
        const mentorEvents = Array.isArray(allEvents)
          ? allEvents.filter((ev) => mentor.myevents.includes(ev._id))
          : [];
        setAllMentorEvents(mentorEvents);
        setActiveEvents(mentorEvents.filter((ev) => ev.status === "active"));
        setPendingEvents(
          mentorEvents.filter((ev) => ev.status === "pending approval")
        );
        setPastEvents(mentorEvents.filter((ev) => ev.status === "completed"));
        setRejectedEvents(
          mentorEvents.filter((ev) => ev.status === "rejected")
        );
        setCancelledEvents(
          mentorEvents.filter((ev) => ev.status === "cancelled")
        );
      })
      .finally(() => setLoading(false));
  }, [user]);

  // Calculate statistics
  const totalEvents = allMentorEvents.length;
  const totalPending = pendingEvents.length;
  // Upcoming events: events with startDate in the current week (Monday-Sunday)
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay() + 1); // Monday
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  const totalUpcoming = allMentorEvents.filter((ev) => {
    if (!ev.startDate) return false;
    const evDate = new Date(ev.startDate);
    return evDate >= startOfWeek && evDate <= endOfWeek;
  }).length;
  // Total students registered: sum of registered.length for active, participants.length for others
  const totalRegistered = allMentorEvents
    .filter((ev) =>
      ["active", "pending approval", "completed"].includes(ev.status)
    )
    .reduce((sum, ev) => {
      if (ev.status === "active") {
        return sum + (Array.isArray(ev.registered) ? ev.registered.length : 0);
      } else {
        return (
          sum + (Array.isArray(ev.participants) ? ev.participants.length : 0)
        );
      }
    }, 0);

  // Modal state for confirm actions
  // type: "delete" | "complete" | "cancel" | "reactivate"
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    type: null, // "delete" or "complete" or "cancel" or "reactivate"
    event: null,
    error: "",
  });
  // Reactivate event handler for cancelled events (uses modal)
  const handleReactivateEvent = (event) => {
    setConfirmModal({
      open: true,
      type: "reactivate",
      event,
      error: "",
    });
  };

  // Delete event handler for rejected events (uses modal)
  const handleDeleteEvent = (event) => {
    setConfirmModal({
      open: true,
      type: "delete",
      event,
      error: "",
    });
  };

  // Complete event handler for active events (uses modal)
  const handleCompleteEvent = (event) => {
    setConfirmModal({
      open: true,
      type: "complete",
      event,
      error: "",
    });
  };

  // Cancel event handler for active events (uses modal)
  const handleCancelEvent = (event) => {
    setConfirmModal({
      open: true,
      type: "cancel",
      event,
      error: "",
    });
  };

  // Confirm modal action
  const handleConfirmModal = async () => {
    if (!confirmModal.event) return;
    if (confirmModal.type === "delete") {
      try {
        const res = await fetch(`/api/admin/events/${confirmModal.event._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "deleted" }),
        });
        if (!res.ok) {
          setConfirmModal((prev) => ({
            ...prev,
            error: "Failed to delete event.",
          }));
          return;
        }
        setRejectedEvents((prev) =>
          prev.filter((ev) => ev._id !== confirmModal.event._id)
        );
        setAllMentorEvents((prev) =>
          prev.filter((ev) => ev._id !== confirmModal.event._id)
        );
        setConfirmModal({ open: false, type: null, event: null, error: "" });
      } catch {
        showAlert("Failed to delete event. Please try again.");
      }
    } else if (confirmModal.type === "complete") {
      try {
        const res = await fetch(`/api/admin/events/${confirmModal.event._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...confirmModal.event, status: "completed" }),
        });
        if (!res.ok) {
          setConfirmModal((prev) => ({
            ...prev,
            error: "Failed to mark event as completed.",
          }));
          return;
        }
        setActiveEvents((prev) =>
          prev.filter((ev) => ev._id !== confirmModal.event._id)
        );
        setPastEvents((prev) => [
          ...prev,
          { ...confirmModal.event, status: "completed" },
        ]);
        setConfirmModal({ open: false, type: null, event: null, error: "" });
      } catch {
        showAlert("Failed to mark event as completed.");
      }
    } else if (confirmModal.type === "cancel") {
      try {
        const res = await fetch(`/api/admin/events/${confirmModal.event._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...confirmModal.event, status: "cancelled" }),
        });
        if (!res.ok) {
          setConfirmModal((prev) => ({
            ...prev,
            error: "Failed to cancel event.",
          }));
          return;
        }
        setActiveEvents((prev) =>
          prev.filter((ev) => ev._id !== confirmModal.event._id)
        );
        setCancelledEvents((prev) => [
          ...prev,
          { ...confirmModal.event, status: "cancelled" },
        ]);
        setConfirmModal({ open: false, type: null, event: null, error: "" });
      } catch {
        showAlert("Failed to cancel event.");
      }
    } else if (confirmModal.type === "reactivate") {
      try {
        const res = await fetch(`/api/admin/events/${confirmModal.event._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...confirmModal.event, status: "active" }),
        });
        if (!res.ok) {
          setConfirmModal((prev) => ({
            ...prev,
            error: "Failed to reactivate event.",
          }));
          return;
        }
        setCancelledEvents((prev) =>
          prev.filter((ev) => ev._id !== confirmModal.event._id)
        );
        setActiveEvents((prev) => [
          ...prev,
          { ...confirmModal.event, status: "active" },
        ]);
        setConfirmModal({ open: false, type: null, event: null, error: "" });
      } catch {
        showAlert("Failed to reactivate event.");
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">My Events</h2>
      </div>

      {/* Event Stats */}
      <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-s2p-pale to-s2p-lavender p-6 rounded-2xl">
          <div className="text-3xl text-s2p-primary mb-2">{totalEvents}</div>
          <div className="text-s2p-dark-plum font-semibold">
            Total Events Created
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-2xl">
          <div className="text-3xl text-yellow-600 mb-2">{totalPending}</div>
          <div className="text-yellow-800 font-semibold">Pending Events</div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
          <div className="text-3xl text-blue-600 mb-2">{totalUpcoming}</div>
          <div className="text-blue-800 font-semibold">
            Upcoming Events (This Week)
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
          <div className="text-3xl text-green-600 mb-2">{totalRegistered}</div>
          <div className="text-green-800 font-semibold">
            Total Students Registered
          </div>
        </div>
      </div>

      {/* Active Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">
          Active Events
        </h3>
        {loading ? (
          <div className="text-center text-lg text-gray-500">
            Loading events...
          </div>
        ) : activeEvents.length === 0 ? (
          <div className="text-center text-lg text-gray-500">
            No active events.
          </div>
        ) : (
          <div className="space-y-4">
            {activeEvents.map((event) => (
              <div
                key={event._id}
                className="border border-s2p-lavender/30 rounded-xl p-6 md:col-span-5"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-s2p-dark-plum">
                      {event.eventTitle}
                    </h4>
                    <p className="text-s2p-primary font-medium">
                      {event.eventType}
                    </p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Active
                  </span>
                </div>
                {/* Row 1: Date, Time, Duration, Registered */}
                <div className="grid md:grid-cols-4 gap-4 mb-2">
                  <div>
                    <span className="text-gray-600 text-sm">Date:</span>
                    <div className="font-medium">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString()
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Time:</span>
                    <div className="font-medium">
                      {event.startTime || "-"} - {event.endTime || "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Duration:</span>
                    <div className="font-medium">
                      {getEventDuration(event)}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Registered:</span>
                    <div className="font-medium">
                      {Array.isArray(event.registered)
                        ? event.registered.length
                        : 0}
                      /{event.maxParticipants}
                    </div>
                  </div>
                </div>
                {/* Row 2: Target Audience, Requirements */}
                <div className="grid md:grid-cols-2 gap-4 mb-2">
                  <div>
                    <span className="text-gray-600 text-sm">
                      Target Audience:
                    </span>
                    <div className="font-medium">
                      {event.targetAudience || "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Requirements:</span>
                    <div className="font-medium">
                      {event.requirements || "-"}
                    </div>
                  </div>
                </div>
                {/* Row 3: Event Link */}
                <div className="mb-2">
                  <span className="text-gray-600 text-sm">Event Link:</span>
                  <div className="font-medium break-all">
                    {event.eventLink ? (
                      <a
                        href={event.eventLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {event.eventLink}
                      </a>
                    ) : (
                      "-"
                    )}
                  </div>
                </div>
                {/* Row 4: Description */}
                <div className="mb-4">
                  <span className="text-gray-600 text-sm">Description:</span>
                  <div className="font-medium whitespace-pre-line">
                    {event.description || "-"}
                  </div>
                </div>
                {/* Fill Rate Bar */}
                <div className="mb-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-s2p-primary h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          event.maxParticipants &&
                          Array.isArray(event.registered)
                            ? (event.registered.length /
                                event.maxParticipants) *
                              100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-blue-300 text-blue-600"
                    onClick={() => {
                      setSelectedEvent(event);
                      setEditModalOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-green-300 text-green-600"
                    onClick={() => handleCompleteEvent(event)}
                  >
                    Complete
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-red-300 text-red-600"
                    onClick={() => handleCancelEvent(event)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mentor Event Edit Modal */}
      {editModalOpen && (
        <MentorEventEditModal
          event={selectedEvent}
          open={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          onSave={async (updatedEvent) => {
            try {
              // Always send mentor's email as updatedBy for notification logic
              const payload = {
                _id: updatedEvent._id,
                eventType: updatedEvent.eventType,
                eventTitle: updatedEvent.eventTitle,
                hostMentor: updatedEvent.hostMentor,
                startDate: updatedEvent.startDate
                  ? updatedEvent.startDate.slice(0, 10)
                  : "",
                startTime: updatedEvent.startTime,
                duration: Number(updatedEvent.duration),
                maxParticipants: Number(updatedEvent.maxParticipants),
                description: updatedEvent.description,
                targetAudience: updatedEvent.targetAudience,
                requirements: updatedEvent.requirements,
                eventLink: updatedEvent.eventLink,
                featured: !!updatedEvent.featured,
                certificate: !!updatedEvent.certificate,
                status: updatedEvent.status,
                registrations: updatedEvent.registrations,
                updatedBy:
                  user?.email || updatedEvent.hostMentor || "mentor@s2p.com",
              };
              const res = await fetch(`/api/admin/events/${updatedEvent._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
              });
              if (!res.ok) {
                let msg = "Failed to update event.";
                try {
                  const errJson = await res.json();
                  if (errJson && errJson.message) msg += `\n${errJson.message}`;
                  // eslint-disable-next-line no-console
                  console.error("Backend error:", errJson);
                } catch {}
                showAlert(msg);
                return;
              }
              // Refetch all events to ensure UI is in sync with backend
              const eventRes = await fetch(`/api/admin/events`);
              const allEvents = eventRes.ok ? await eventRes.json() : [];
              const mentorEvents = allEvents.filter(
                (ev) => user && ev.hostMentor === user.name
              );
              setAllMentorEvents(mentorEvents);
              setActiveEvents(
                mentorEvents.filter((ev) => ev.status === "active")
              );
              setPendingEvents(
                mentorEvents.filter((ev) => ev.status === "pending approval")
              );
              setPastEvents(
                mentorEvents.filter((ev) => ev.status === "completed")
              );
              setRejectedEvents(
                mentorEvents.filter((ev) => ev.status === "rejected")
              );
            } catch (err) {
              showAlert("Failed to update event. Please try again.");
            } finally {
              setEditModalOpen(false);
            }
          }}
        />
      )}
      {/* Pending Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">
          Pending Events
        </h3>
        {loading ? (
          <div className="text-center text-lg text-gray-500">
            Loading events...
          </div>
        ) : pendingEvents.length === 0 ? (
          <div className="text-center text-lg text-gray-500">
            No pending events.
          </div>
        ) : (
          <div className="space-y-4">
            {pendingEvents.map((event) => (
              <div
                key={event._id}
                className="border border-yellow-200 rounded-xl p-6 md:col-span-5"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-s2p-dark-plum">
                      {event.eventTitle}
                    </h4>
                    <p className="text-s2p-primary font-medium">
                      {event.eventType}
                    </p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                    Pending Approval
                  </span>
                </div>
                {/* Row 1: Date, Time, Duration, Registered */}
                <div className="grid md:grid-cols-4 gap-4 mb-2">
                  <div>
                    <span className="text-gray-600 text-sm">Date:</span>
                    <div className="font-medium">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString()
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Time:</span>
                    <div className="font-medium">
                      {event.startTime || "-"} - {event.endTime || "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Duration:</span>
                    <div className="font-medium">
                      {event.duration !== undefined && event.duration !== null
                        ? `${Math.floor(event.duration / 60)}h ${event.duration % 60}m`
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Registered:</span>
                    <div className="font-medium">
                      {event.participants?.length ?? 0}/{event.maxParticipants}
                    </div>
                  </div>
                </div>
                {/* Row 2: Target Audience, Requirements */}
                <div className="grid md:grid-cols-2 gap-4 mb-2">
                  <div>
                    <span className="text-gray-600 text-sm">
                      Target Audience:
                    </span>
                    <div className="font-medium">
                      {event.targetAudience || "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Requirements:</span>
                    <div className="font-medium">
                      {event.requirements || "-"}
                    </div>
                  </div>
                </div>
                {/* Row 3: Event Link */}
                <div className="mb-2">
                  <span className="text-gray-600 text-sm">Event Link:</span>
                  <div className="font-medium break-all">
                    {event.eventLink ? (
                      <a
                        href={event.eventLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {event.eventLink}
                      </a>
                    ) : (
                      "-"
                    )}
                  </div>
                </div>
                {/* Row 4: Description */}
                <div className="mb-4">
                  <span className="text-gray-600 text-sm">Description:</span>
                  <div className="font-medium whitespace-pre-line">
                    {event.description || "-"}
                  </div>
                </div>
                {/* Fill Rate Bar */}
                <div className="mb-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          event.maxParticipants
                            ? ((event.participants?.length ?? 0) /
                                event.maxParticipants) *
                              100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-blue-300 text-blue-600"
                    onClick={() => {
                      setSelectedEvent(event);
                      setEditModalOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-red-300 text-red-600"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">
          Past Events
        </h3>
        {loading ? (
          <div className="text-center text-lg text-gray-500">
            Loading events...
          </div>
        ) : pastEvents.length === 0 ? (
          <div className="text-center text-lg text-gray-500">
            No past events.
          </div>
        ) : (
          <div className="space-y-4">
            {pastEvents.map((event) => (
              <div
                key={event._id}
                className="border border-gray-200 rounded-xl p-6 md:col-span-5"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-700">
                      {event.eventTitle}
                    </h4>
                    <p className="text-gray-500">{event.eventType}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString()
                        : "-"}
                    </div>
                  </div>
                </div>
                <div className="grid md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <span className="text-gray-600 text-sm">Registered:</span>
                    <div className="font-medium">
                      {event.participants?.length ?? 0}/{event.maxParticipants}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Fill Rate:</span>
                    <div className="font-medium">
                      {event.maxParticipants
                        ? Math.round(
                            ((event.participants?.length ?? 0) /
                              event.maxParticipants) *
                              100
                          )
                        : 0}
                      %
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Certificate:</span>
                    <div className="font-medium">
                      {event.certificate ? "Yes" : "No"}
                    </div>
                  </div>
                </div>
                {/* No buttons for past events */}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inactive Events (Rejected + Cancelled) */}
      <div className="bg-white rounded-2xl p-8 shadow-lg max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold text-red-700 mb-6">
          Inactive Events
        </h3>
        {loading ? (
          <div className="text-center text-lg text-gray-500">
            Loading events...
          </div>
        ) : rejectedEvents.length + cancelledEvents.length === 0 ? (
          <div className="text-center text-lg text-gray-500">
            No inactive events.
          </div>
        ) : (
          <div className="space-y-4">
            {[...rejectedEvents, ...cancelledEvents].map((event) => (
              <div
                key={event._id}
                className="border border-red-200 rounded-xl p-6 md:col-span-5"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-red-700">
                      {event.eventTitle}
                    </h4>
                    <p className="text-red-500 font-medium">
                      {event.eventType}
                    </p>
                  </div>
                  <span
                    className={`bg-red-100 px-3 py-1 rounded-full text-sm font-medium ${
                      event.status === "rejected"
                        ? "text-red-800"
                        : "text-gray-700"
                    }`}
                  >
                    {event.status === "rejected" ? "Rejected" : "Cancelled"}
                  </span>
                </div>
                {/* Row 1: Date, Time, Duration, Registered */}
                <div className="grid md:grid-cols-4 gap-4 mb-2">
                  <div>
                    <span className="text-gray-600 text-sm">Date:</span>
                    <div className="font-medium">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString()
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Time:</span>
                    <div className="font-medium">
                      {event.startTime || "-"} - {event.endTime || "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Duration:</span>
                    <div className="font-medium">
                      {event.duration !== undefined && event.duration !== null
                        ? `${Math.floor(event.duration / 60)}h ${event.duration % 60}m`
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Registered:</span>
                    <div className="font-medium">
                      {event.participants?.length ?? 0}/{event.maxParticipants}
                    </div>
                  </div>
                </div>
                {/* Row 2: Target Audience, Requirements */}
                <div className="grid md:grid-cols-2 gap-4 mb-2">
                  <div>
                    <span className="text-gray-600 text-sm">
                      Target Audience:
                    </span>
                    <div className="font-medium">
                      {event.targetAudience || "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Requirements:</span>
                    <div className="font-medium">
                      {event.requirements || "-"}
                    </div>
                  </div>
                </div>
                {/* Row 3: Event Link */}
                <div className="mb-2">
                  <span className="text-gray-600 text-sm">Event Link:</span>
                  <div className="font-medium break-all">
                    {event.eventLink ? (
                      <a
                        href={event.eventLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {event.eventLink}
                      </a>
                    ) : (
                      "-"
                    )}
                  </div>
                </div>
                {/* Row 4: Description */}
                <div className="mb-4">
                  <span className="text-gray-600 text-sm">Description:</span>
                  <div className="font-medium whitespace-pre-line">
                    {event.description || "-"}
                  </div>
                </div>
                {/* Fill Rate Bar */}
                <div className="mb-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-400 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          event.maxParticipants
                            ? ((event.participants?.length ?? 0) /
                                event.maxParticipants) *
                              100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex space-x-3">
                  {event.status === "rejected" && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-blue-300 text-blue-600"
                        onClick={() => {
                          setSelectedEvent(event);
                          setEditModalOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-yellow-300 text-yellow-700"
                        onClick={async () => {
                          // Resubmit: set status to 'pending approval'
                          try {
                            const res = await fetch(
                              `/api/admin/events/${event._id}`,
                              {
                                method: "PUT",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  ...event,
                                  status: "pending approval",
                                }),
                              }
                            );
                            if (!res.ok) {
                              const { showAlert } = useGlobalAlert();
                              showAlert("Failed to resubmit event.");
                              return;
                            }
                            setRejectedEvents((prev) =>
                              prev.filter((ev) => ev._id !== event._id)
                            );
                            setPendingEvents((prev) => [
                              ...prev,
                              { ...event, status: "pending approval" },
                            ]);
                          } catch {
                            showAlert("Failed to resubmit event.");
                          }
                        }}
                      >
                        Resubmit
                      </Button>
                    </>
                  )}
                  {event.status === "cancelled" && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-blue-300 text-blue-600"
                        onClick={() => {
                          setSelectedEvent(event);
                          setEditModalOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-green-300 text-green-600"
                        onClick={() => handleReactivateEvent(event)}
                      >
                        Reactivate
                      </Button>
                    </>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-red-300 text-red-600"
                    onClick={() => handleDeleteEvent(event)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Confirm Modal for Delete/Complete */}
      <ConfirmModal
        open={confirmModal.open}
        title={
          confirmModal.type === "delete"
            ? "Delete Event"
            : confirmModal.type === "complete"
            ? "Mark Event as Completed"
            : confirmModal.type === "cancel"
            ? "Cancel Event"
            : confirmModal.type === "reactivate"
            ? "Reactivate Event"
            : "Confirm Action"
        }
        message={
          confirmModal.type === "delete"
            ? "Are you sure you want to delete this event? This action cannot be undone."
            : confirmModal.type === "complete"
            ? "Mark this event as completed?"
            : confirmModal.type === "cancel"
            ? "Are you sure you want to cancel this event? This action cannot be undone."
            : confirmModal.type === "reactivate"
            ? "Are you sure you want to reactivate this event?"
            : "Are you sure?"
        }
        confirmText={
          confirmModal.type === "delete"
            ? "Delete"
            : confirmModal.type === "complete"
            ? "Complete"
            : confirmModal.type === "cancel"
            ? "Cancel"
            : confirmModal.type === "reactivate"
            ? "Reactivate"
            : "Confirm"
        }
        cancelText="Cancel"
        onConfirm={handleConfirmModal}
        onCancel={() =>
          setConfirmModal({ open: false, type: null, event: null, error: "" })
        }
        error={confirmModal.error}
      />
    </div>
  );
};

export default MentorEvents;
