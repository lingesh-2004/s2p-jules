import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEventForm } from "@/hooks/useEventForm";
import TimeInput from "../shared/TimeInput";

const EditEventModal = ({ event, open, onClose, onSave }) => {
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

  const isInternship = (form.eventType || "").toLowerCase() === "internship";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-s2p-dark-plum mb-4">
          Edit Event
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Event Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
            <Input
              name="eventTitle"
              value={form.eventTitle || ""}
              onChange={(e) => handleChange("eventTitle", e.target.value)}
            />
            {errors.eventTitle && <p className="text-red-500 text-xs mt-1">{errors.eventTitle}</p>}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Start Time & End Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
              <TimeInput
                value={form.startTime || ""}
                onChange={(value) => handleChange("startTime", value)}
                period={form.startPeriod}
                onPeriodChange={(period) => handleChange("startPeriod", period)}
              />
              {errors.startTime && <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
              <TimeInput
                value={form.endTime || ""}
                onChange={(value) => handleChange("endTime", value)}
                period={form.endPeriod}
                onPeriodChange={(period) => handleChange("endPeriod", period)}
              />
              {errors.endTime && <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>}
            </div>
          </div>
          {/* Duration */}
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
                    value={form.durationMonths || ""}
                    onChange={(e) => handleChange("durationMonths", e.target.value)}
                  />
                  <Input
                    type="number"
                    min="0"
                    placeholder="Weeks"
                    className="rounded-xl w-20"
                    value={form.durationWeeks || ""}
                    onChange={(e) => handleChange("durationWeeks", e.target.value)}
                  />
                </>
              )}
              {/* Other duration fields can be added if needed for other event types */}
            </div>
          </div>
          {/* Other fields */}
          <div className="grid md:grid-cols-2 gap-4">
            <Input name="maxParticipants" type="number" min="1" value={form.maxParticipants || ""} onChange={(e) => handleChange("maxParticipants", e.target.value)} />
            {errors.maxParticipants && <p className="text-red-500 text-xs mt-1">{errors.maxParticipants}</p>}
            <Input name="eventLink" value={form.eventLink || ""} onChange={(e) => handleChange("eventLink", e.target.value)} placeholder="https://..." type="url" />
          </div>
          <Textarea name="description" value={form.description || ""} onChange={(e) => handleChange("description", e.target.value)} />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          <Textarea name="targetAudience" value={form.targetAudience || ""} onChange={(e) => handleChange("targetAudience", e.target.value)} />
          {errors.targetAudience && <p className="text-red-500 text-xs mt-1">{errors.targetAudience}</p>}
          <Textarea name="requirements" value={form.requirements || ""} onChange={(e) => handleChange("requirements", e.target.value)} />
          {errors.requirements && <p className="text-red-500 text-xs mt-1">{errors.requirements}</p>}

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEventModal;
