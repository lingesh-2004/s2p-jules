import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const MentorEventEditModal = ({ event, open, onClose, onSave }) => {
  const [form, setForm] = useState({ ...event });
  // Duration fields
  const [durationMonths, setDurationMonths] = useState(event?.duration?.months || "");
  const [durationWeeks, setDurationWeeks] = useState(event?.duration?.weeks || "");
  const [durationHours, setDurationHours] = useState(event?.duration?.hours || "");
  const [durationMinutes, setDurationMinutes] = useState(event?.duration?.minutes || "");

  useEffect(() => {
  setForm({ ...event });
  setDurationMonths(event?.duration?.months || "");
  setDurationWeeks(event?.duration?.weeks || "");
  setDurationHours(event?.duration?.hours || "");
  setDurationMinutes(event?.duration?.minutes || "");
  }, [event]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "durationMonths") setDurationMonths(value);
    else if (name === "durationWeeks") setDurationWeeks(value);
    else if (name === "durationHours") setDurationHours(value);
    else if (name === "durationMinutes") setDurationMinutes(value);
    else {
      setForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      duration: {
        months: durationMonths,
        weeks: durationWeeks,
        hours: durationHours,
        minutes: durationMinutes,
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-s2p-dark-plum mb-4">Edit Event</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Event Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Event Type</label>
            <Input name="eventType" value={form.eventType || ""} onChange={handleChange} required />
          </div>
          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
              <Input name="eventTitle" value={form.eventTitle || ""} onChange={handleChange} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Host Mentor</label>
              <Input name="hostMentor" value={form.hostMentor || ""} onChange={handleChange} required />
            </div>
          </div>
          {/* Date and Time */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <Input name="startDate" type="date" value={form.startDate ? form.startDate.slice(0, 10) : ""} onChange={handleChange} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
              <Input name="startTime" type="time" value={form.startTime || ""} onChange={handleChange} />
            </div>
          </div>
          {/* Duration on its own line */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
            <div className="flex gap-2 items-center">
              <Input
                name="durationMonths"
                type="number"
                min="0"
                placeholder="Months"
                className="rounded-xl w-20"
                value={durationMonths}
                onChange={handleChange}
              />
              <Input
                name="durationWeeks"
                type="number"
                min="0"
                placeholder="Weeks"
                className="rounded-xl w-20"
                value={durationWeeks}
                onChange={handleChange}
              />
              <Input
                name="durationHours"
                type="number"
                min="0"
                placeholder="Hours"
                className="rounded-xl w-20"
                value={durationHours}
                onChange={handleChange}
              />
              <Input
                name="durationMinutes"
                type="number"
                min="0"
                max="59"
                placeholder="Minutes"
                className="rounded-xl w-20"
                value={durationMinutes}
                onChange={handleChange}
              />
              
            </div>
          </div>
          {/* Capacity */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Participants</label>
              <Input name="maxParticipants" type="number" min="1" value={form.maxParticipants || ""} onChange={handleChange} required />
            </div>
          </div>
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
            <Textarea name="description" value={form.description || ""} onChange={handleChange} required />
          </div>
          {/* Target Audience and Requirements */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
              <Textarea name="targetAudience" value={form.targetAudience || ""} onChange={handleChange} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
              <Textarea name="requirements" value={form.requirements || ""} onChange={handleChange} required />
            </div>
          </div>
          {/* Event Link */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Link</label>
              <Input name="eventLink" type="url" value={form.eventLink || ""} onChange={handleChange} />
            </div>
          </div>
          {/* Mentor Settings */}
          <div className="pt-6">
            <div className="flex items-center space-x-3">
              <input name="certificate" type="checkbox" checked={form.certificate || false} onChange={handleChange} className="rounded" />
              <label htmlFor="certificate" className="text-sm text-gray-700">Issue completion certificate</label>
            </div>
          </div>
          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" className="border-gray-300 text-gray-700 py-3 rounded-xl text-lg" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-s2p-primary hover:bg-s2p-medium text-white py-3 rounded-xl text-lg font-semibold">Save</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MentorEventEditModal;
