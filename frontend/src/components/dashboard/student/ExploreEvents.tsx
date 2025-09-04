import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserContext } from "@/context/UserContext";

const ExploreEvents = () => {
  // ...component logic...
  useEffect(() => {
    console.log("[ExploreEvents] mounted");
  }, []);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEvent, setModalEvent] = useState(null);
  const { user } = useContext(UserContext);
  const { showAlert } = useGlobalAlert();

  const eventTypes = [
    "All",
    "Webinar",
    "Workshop",
    "Bootcamp",
    "Hackathon",
    "Internship",
  ];

  useEffect(() => {
    setLoading(true);
    fetch(`/api/admin/events`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  const filteredEvents = events.filter((event) => {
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
      // No alert, just update button state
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
  }
}
