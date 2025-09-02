
import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CreateEvent = () => {
  const [eventType, setEventType] = useState("Webinar");
  const [eventTitle, setEventTitle] = useState("");
  const { user } = useUser();
  const [hostMentor, setHostMentor] = useState(user?.name || "");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [durationMonths, setDurationMonths] = useState("");
  const [durationWeeks, setDurationWeeks] = useState("");
  const [durationHours, setDurationHours] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");
  const [maxParticipants, setMaxParticipants] = useState("");
  const [description, setDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [requirements, setRequirements] = useState("");
  const [certificate, setCertificate] = useState(false);
  const [eventLink, setEventLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const eventTypes = ["Webinar", "Workshop", "Bootcamp"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    try {
      // Change endpoint as needed for mentor event creation
      const res = await fetch(`/api/mentor/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType,
          eventTitle,
          hostMentor,
          startDate,
          ...(startTime ? { startTime } : {}),
          duration: {
            months: durationMonths,
            weeks: durationWeeks,
            hours: durationHours,
            minutes: durationMinutes,
          },
          maxParticipants: Number(maxParticipants),
          description,
          targetAudience,
          requirements,
          certificate,
          eventLink,
          email: user?.email,
        }),
      });
      if (!res.ok) throw new Error("Failed to create event");
      setSuccess("Event created successfully!");
      setEventTitle("");
      setHostMentor(user?.name || "");
      setStartDate("");
      setStartTime("");
  setDurationMonths("");
  setDurationWeeks("");
  setDurationHours("");
  setDurationMinutes("");
      setMaxParticipants("");
      setDescription("");
      setTargetAudience("");
      setRequirements("");
      setCertificate(false);
      setEventLink("");
    } catch (err: any) {
      setError(err.message || "Error creating event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-2">Create New Event</h2>
        <p className="text-gray-600">Share your expertise by creating engaging events for students</p>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Event Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Event Type</label>
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((type) => (
                <Button
                  key={type}
                  type="button"
                  variant={eventType === type ? "default" : "outline"}
                  onClick={() => setEventType(type)}
                  className={
                    eventType === type
                      ? "bg-s2p-primary text-white border-s2p-primary"
                      : "border-s2p-primary text-s2p-primary hover:bg-s2p-pale hover:text-s2p-primary"
                  }
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
              <Input
                placeholder="Enter event title..."
                className="rounded-xl"
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Host Mentor</label>
              <Input
                type="text"
                placeholder={user?.name || "Enter your name..."}
                className="rounded-xl"
                value={hostMentor}
                onChange={(e) => setHostMentor(e.target.value)}
                required
              />
            </div>
          </div>


          {/* Date and Time */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <Input
                type="date"
                className="rounded-xl"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
              <Input
                type="time"
                className="rounded-xl"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
              <div className="flex gap-2 items-center">
                <Input
                  type="number"
                  min="0"
                  placeholder="Months"
                  className="rounded-xl w-24"
                  value={durationMonths}
                  onChange={e => setDurationMonths(e.target.value)}
                />
                <Input
                  type="number"
                  min="0"
                  placeholder="Weeks"
                  className="rounded-xl w-24"
                  value={durationWeeks}
                  onChange={e => setDurationWeeks(e.target.value)}
                />
                <Input
                  type="number"
                  min="0"
                  placeholder="Hours"
                  className="rounded-xl w-24"
                  value={durationHours}
                  onChange={e => setDurationHours(e.target.value)}
                />
                <Input
                  type="number"
                  min="0"
                  max="59"
                  placeholder="Minutes"
                  className="rounded-xl w-24"
                  value={durationMinutes}
                  onChange={e => setDurationMinutes(e.target.value)}
                />
                
              </div>
            </div>
          </div>

          {/* Capacity */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Participants</label>
              <Input
                type="number"
                placeholder="25"
                min="1"
                className="rounded-xl"
                value={maxParticipants}
                onChange={(e) => setMaxParticipants(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
            <Textarea
              placeholder="Describe what participants will learn, prerequisites, and what to expect..."
              className="rounded-xl min-h-[120px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Target Audience and Requirements */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
              <Textarea
                placeholder="Who is this event for?"
                className="rounded-xl"
                rows={4}
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
              <Textarea
                placeholder="List any prerequisites or requirements..."
                className="rounded-xl"
                rows={4}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Event Link */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Link</label>
              <Input
                type="url"
                placeholder="https://..."
                className="rounded-xl"
                value={eventLink}
                onChange={(e) => setEventLink(e.target.value)}
              />
            </div>
          </div>

          {/* Mentor Settings */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-s2p-dark-plum mb-4">Mentor Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="certificate"
                  className="rounded"
                  checked={certificate}
                  onChange={(e) => setCertificate(e.target.checked)}
                />
                <label htmlFor="certificate" className="text-sm text-gray-700">Issue completion certificate</label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 pt-6">
            <Button
              type="submit"
              className="flex-1 bg-s2p-primary hover:bg-s2p-medium text-white py-3 rounded-xl text-lg font-semibold"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Event"}
            </Button>
          </div>
          {success && (
            <div className="text-green-600 font-semibold mt-4">{success}</div>
          )}
          {error && (
            <div className="text-red-600 font-semibold mt-4">{error}</div>
          )}
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
