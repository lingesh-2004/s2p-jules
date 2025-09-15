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
  const [endTime, setEndTime] = useState("");
  const [maxParticipants, setMaxParticipants] = useState("");
  const [description, setDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [requirements, setRequirements] = useState("");
  const [certificate, setCertificate] = useState(false);
  const [eventLink, setEventLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState<any>({});

  const eventTypes = ["Webinar", "Workshop", "Bootcamp"];

  const validate = () => {
    let tempErrors: any = {};
    if (!eventTitle) tempErrors.eventTitle = "Event title is required.";
    if (!hostMentor) tempErrors.hostMentor = "Host mentor is required.";
    if (!startDate) tempErrors.startDate = "Start date is required.";
    if (!startTime) tempErrors.startTime = "Start time is required.";
    if (!endTime) tempErrors.endTime = "End time is required.";
    if (startTime && endTime && endTime <= startTime) {
      tempErrors.endTime = "End time must be after start time.";
    }
    if (!maxParticipants) tempErrors.maxParticipants = "Max participants is required.";
    if (!description) tempErrors.description = "Description is required.";
    if (!targetAudience) tempErrors.targetAudience = "Target audience is required.";
    if (!requirements) tempErrors.requirements = "Requirements are required.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);
      setSuccess("");
      setErrors({});
      try {
        const res = await fetch(`/api/mentor/events`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventType,
            eventTitle,
            hostMentor,
            startDate,
            startTime,
            endTime,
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
        setEndTime("");
        setMaxParticipants("");
        setDescription("");
        setTargetAudience("");
        setRequirements("");
        setCertificate(false);
        setEventLink("");
      } catch (err: any) {
        setErrors({ submit: err.message || "Error creating event" });
      } finally {
        setLoading(false);
      }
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

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
              <Input
                placeholder="Enter event title..."
                className="rounded-xl"
                value={eventTitle}
                onChange={(e) => {
                  setEventTitle(e.target.value);
                  if (errors.eventTitle) validate();
                }}
              />
              {errors.eventTitle && <p className="text-red-500 text-xs mt-1">{errors.eventTitle}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Host Mentor</label>
              <Input
                type="text"
                placeholder={user?.name || "Enter your name..."}
                className="rounded-xl"
                value={hostMentor}
                onChange={(e) => {
                  setHostMentor(e.target.value);
                  if (errors.hostMentor) validate();
                }}
              />
              {errors.hostMentor && <p className="text-red-500 text-xs mt-1">{errors.hostMentor}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <Input
                type="date"
                className="rounded-xl"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (errors.startDate) validate();
                }}
              />
              {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
              <Input
                type="time"
                className="rounded-xl"
                value={startTime}
                onChange={e => {
                  setStartTime(e.target.value);
                  if (errors.startTime) validate();
                }}
              />
              {errors.startTime && <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
              <Input
                type="time"
                className="rounded-xl"
                value={endTime}
                onChange={e => {
                  setEndTime(e.target.value);
                  if (errors.endTime) validate();
                }}
              />
              {errors.endTime && <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Participants</label>
              <Input
                type="number"
                placeholder="25"
                min="1"
                className="rounded-xl"
                value={maxParticipants}
                onChange={(e) => {
                  setMaxParticipants(e.target.value);
                  if (errors.maxParticipants) validate();
                }}
              />
              {errors.maxParticipants && <p className="text-red-500 text-xs mt-1">{errors.maxParticipants}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
            <Textarea
              placeholder="Describe what participants will learn, prerequisites, and what to expect..."
              className="rounded-xl min-h-[120px]"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) validate();
              }}
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
              <Textarea
                placeholder="Who is this event for?"
                className="rounded-xl"
                rows={4}
                value={targetAudience}
                onChange={(e) => {
                  setTargetAudience(e.target.value);
                  if (errors.targetAudience) validate();
                }}
              />
              {errors.targetAudience && <p className="text-red-500 text-xs mt-1">{errors.targetAudience}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
              <Textarea
                placeholder="List any prerequisites or requirements..."
                className="rounded-xl"
                rows={4}
                value={requirements}
                onChange={(e) => {
                  setRequirements(e.target.value);
                  if (errors.requirements) validate();
                }}
              />
              {errors.requirements && <p className="text-red-500 text-xs mt-1">{errors.requirements}</p>}
            </div>
          </div>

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
          {errors.submit && (
            <div className="text-red-600 font-semibold mt-4">{errors.submit}</div>
          )}
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
