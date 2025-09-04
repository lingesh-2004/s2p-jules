import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EditEventModal = ({ event, open, onClose, onSave }) => {
  const safeEvent = event || {};
  const safeDuration = safeEvent.duration || {};
  const [form, setForm] = useState({ ...safeEvent });
  // End time field
  const [endTime, setEndTime] = useState(safeEvent.endTime || "");
  // Duration fields
  const [durationMonths, setDurationMonths] = useState(safeDuration.months || "");
  const [durationWeeks, setDurationWeeks] = useState(safeDuration.weeks || "");
  const [durationHours, setDurationHours] = useState(safeDuration.hours || "");
  const [durationMinutes, setDurationMinutes] = useState(safeDuration.minutes || "");
  // Only show months/weeks for internships
  const isInternship = (form.eventType || '').toLowerCase() === 'internship';

  useEffect(() => {
  const safeEvent = event || {};
  const safeDuration = safeEvent.duration || {};
  setForm({ ...safeEvent });
  setEndTime(safeEvent.endTime || "");
  setDurationMonths(safeDuration.months || "");
  setDurationWeeks(safeDuration.weeks || "");
  setDurationHours(safeDuration.hours || "");
  setDurationMinutes(safeDuration.minutes || "");
  }, [event]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "endTime") {
      setEndTime(value);
    } else {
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
      endTime,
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
        <h2 className="text-2xl font-bold text-s2p-dark-plum mb-4">
          Edit Event
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Event Title & Host Mentor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
              <Input
                name="eventTitle"
                value={form.eventTitle || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <Input
                  name="startTime"
                  type="time"
                  value={form.startTime || ""}
                  onChange={handleChange}
                  required
                  className="rounded-xl w-full"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <Input
                  name="endTime"
                  type="time"
                  value={endTime}
                  onChange={handleChange}
                  required
                  className="rounded-xl w-full"
                />
              </div>
            </div>
          </div>
          {/* Duration on next line, spanning both columns */}
          <div className="col-span-2 mt-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
            <div className="flex gap-2 flex-wrap">
              {isInternship && (
                <>
                  <Input
                    type="number"
                    min="0"
                    placeholder="Months"
                    className="rounded-xl w-20"
                    value={durationMonths}
                    onChange={e => setDurationMonths(e.target.value)}
                  />
                  <Input
                    type="number"
                    min="0"
                    placeholder="Weeks"
                    className="rounded-xl w-20"
                    value={durationWeeks}
                    onChange={e => setDurationWeeks(e.target.value)}
                  />
                </>
              )}
              <Input
                type="number"
                min="0"
                placeholder="Hours"
                className="rounded-xl w-20"
                value={durationHours}
                onChange={e => setDurationHours(e.target.value)}
              />
              <Input
                type="number"
                min="0"
                max="59"
                placeholder="Minutes"
                className="rounded-xl w-20"
                value={durationMinutes}
                onChange={e => setDurationMinutes(e.target.value)}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Max Participants & Event Link */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Participants
              </label>
              <Input
                name="maxParticipants"
                type="number"
                min="1"
                value={form.maxParticipants || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Link
              </label>
              <Input
                name="eventLink"
                value={form.eventLink || ""}
                onChange={handleChange}
                placeholder="https://..."
                type="url"
              />
            </div>
          </div>
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Description
            </label>
            <Textarea
              name="description"
              value={form.description || ""}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Target Audience & Requirements */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Target Audience
              </label>
              <Textarea
                name="targetAudience"
                value={form.targetAudience || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Requirements
              </label>
              <Textarea
                name="requirements"
                value={form.requirements || ""}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          {/* Admin Settings */}
          <div className="border-t pt-4">
            <h3 className="text-lg font-bold text-s2p-primary mb-2">
              Admin Settings
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    name="featured"
                    type="checkbox"
                    checked={form.featured || false}
                    onChange={handleChange}
                    className="rounded"
                  />
                  <label htmlFor="featured" className="text-sm text-gray-700">
                    Feature on homepage
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    name="certificate"
                    type="checkbox"
                    checked={form.certificate || false}
                    onChange={handleChange}
                    className="rounded"
                  />
                  <label
                    htmlFor="certificate"
                    className="text-sm text-gray-700"
                  >
                    Award certificates
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              className="border-gray-300 text-gray-700 py-3 rounded-xl text-lg"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-s2p-primary hover:bg-s2p-medium text-white py-3 rounded-xl text-lg font-semibold"
            >
              Save
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEventModal;
