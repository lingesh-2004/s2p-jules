import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEventForm } from "@/hooks/useEventForm";
import TimeInput from "../shared/TimeInput";

const MentorEventEditModal = ({ event, open, onClose, onSave }) => {
  const { form, errors, handleChange, handleSubmit, setForm } = useEventForm({
    initialState: event,
    onSubmit: async (data) => {
      await onSave(data);
      onClose();
    },
  });

  useEffect(() => {
    if (event) {
      const newForm = { ...event };
      if (newForm.startTime) {
        const timeMatch = newForm.startTime.match(/(\d{1,2}:\d{2})(AM|PM)/i);
        if (timeMatch) {
          newForm.startTime = timeMatch[1];
          newForm.startPeriod = timeMatch[2].toUpperCase() as 'AM' | 'PM';
        }
      }
      if (newForm.endTime) {
        const timeMatch = newForm.endTime.match(/(\d{1,2}:\d{2})(AM|PM)/i);
        if (timeMatch) {
          newForm.endTime = timeMatch[1];
          newForm.endPeriod = timeMatch[2].toUpperCase() as 'AM' | 'PM';
        }
      }
      setForm(newForm);
    }
  }, [event, setForm]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-s2p-dark-plum mb-4">Edit Event</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Event Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Event Type</label>
            <Input name="eventType" value={form.eventType || ""} onChange={(e) => handleChange("eventType", e.target.value)} />
            {errors.eventType && <p className="text-red-500 text-xs mt-1">{errors.eventType}</p>}
          </div>
          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
              <Input name="eventTitle" value={form.eventTitle || ""} onChange={(e) => handleChange("eventTitle", e.target.value)} />
              {errors.eventTitle && <p className="text-red-500 text-xs mt-1">{errors.eventTitle}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Host Mentor</label>
              <Input name="hostMentor" value={form.hostMentor || ""} onChange={(e) => handleChange("hostMentor", e.target.value)} />
              {errors.hostMentor && <p className="text-red-500 text-xs mt-1">{errors.hostMentor}</p>}
            </div>
          </div>
          {/* Date and Time */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <Input name="startDate" type="date" value={form.startDate ? form.startDate.slice(0, 10) : ""} onChange={(e) => handleChange("startDate", e.target.value)} />
              {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
              <TimeInput
                value={form.startTime || ""}
                onChange={(value) => handleChange("startTime", value)}
                period={form.startPeriod}
                onPeriodChange={(period) => handleChange("startPeriod", period)}
              />
              {errors.startTime && <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
              <TimeInput
                value={form.endTime || ""}
                onChange={(value) => handleChange("endTime", value)}
                period={form.endPeriod}
                onPeriodChange={(period) => handleChange("endPeriod", period)}
              />
              {errors.endTime && <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>}
            </div>
          </div>
          {/* Capacity */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Participants</label>
              <Input name="maxParticipants" type="number" min="1" value={form.maxParticipants || ""} onChange={(e) => handleChange("maxParticipants", e.target.value)} />
              {errors.maxParticipants && <p className="text-red-500 text-xs mt-1">{errors.maxParticipants}</p>}
            </div>
          </div>
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
            <Textarea name="description" value={form.description || ""} onChange={(e) => handleChange("description", e.target.value)} />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>
          {/* Target Audience and Requirements */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
              <Textarea name="targetAudience" value={form.targetAudience || ""} onChange={(e) => handleChange("targetAudience", e.target.value)} />
              {errors.targetAudience && <p className="text-red-500 text-xs mt-1">{errors.targetAudience}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
              <Textarea name="requirements" value={form.requirements || ""} onChange={(e) => handleChange("requirements", e.target.value)} />
              {errors.requirements && <p className="text-red-500 text-xs mt-1">{errors.requirements}</p>}
            </div>
          </div>
          {/* Event Link */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Link</label>
              <Input name="eventLink" type="url" value={form.eventLink || ""} onChange={(e) => handleChange("eventLink", e.target.value)} />
            </div>
          </div>
          {/* Mentor Settings */}
          <div className="pt-6">
            <div className="flex items-center space-x-3">
              <input name="certificate" type="checkbox" checked={form.certificate || false} onChange={(e) => handleChange("certificate", e.target.checked)} className="rounded" />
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
