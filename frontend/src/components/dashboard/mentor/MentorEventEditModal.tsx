import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const MentorEventEditModal = ({ event, open, onClose, onSave }) => {
  const [form, setForm] = useState({ ...event });
  const [startTime, setStartTime] = useState(event?.startTime || "");
  const [endTime, setEndTime] = useState(event?.endTime || "");

  useEffect(() => {
    setForm({ ...event });
    setStartTime(event?.startTime || "");
    setEndTime(event?.endTime || "");
  }, [event]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "startTime") setStartTime(value);
    else if (name === "endTime") setEndTime(value);
    else {
      setForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Calculate duration in minutes
    const [startHour, startMinute] = startTime.split(":").map(Number);
    const [endHour, endMinute] = endTime.split(":").map(Number);
    const duration = (endHour * 60 + endMinute) - (startHour * 60 + startMinute);
    if (duration <= 0) {
      alert("End time must be after start time.");
      return;
    }
    onSave({
      ...form,
      startTime,
      endTime,
      duration,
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
              <Input name="startTime" type="time" value={startTime} onChange={handleChange} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
              <Input name="endTime" type="time" value={endTime} onChange={handleChange} required />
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
