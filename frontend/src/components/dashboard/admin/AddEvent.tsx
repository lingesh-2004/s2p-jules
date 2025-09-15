import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEventForm } from "@/hooks/useEventForm";
import TimeInput from "../shared/TimeInput";

const AddEvent = () => {
  const { form, errors, loading, success, handleChange, handleSubmit, setForm } = useEventForm({
    onSubmit: async (data) => {
      const res = await fetch(`/api/admin/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create event");
    },
  });

  const eventTypes = [
    "Webinar",
    "Workshop",
    "Bootcamp",
    "Hackathon",
    "Internship",
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-2">
          Add New Event
        </h2>
        <p className="text-gray-600">
          Create and manage platform-wide events for the S2P community
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Event Type
            </label>
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((type) => (
                <Button
                  key={type}
                  type="button"
                  variant={form.eventType === type ? "default" : "outline"}
                  onClick={() => handleChange("eventType", type)}
                  className={`${
                    form.eventType === type
                      ? "bg-s2p-primary text-white"
                      : "border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
                  }`}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Title
              </label>
              <Input
                placeholder="Enter event title..."
                className="rounded-xl"
                value={form.eventTitle}
                onChange={(e) => handleChange("eventTitle", e.target.value)}
              />
              {errors.eventTitle && <p className="text-red-500 text-xs mt-1">{errors.eventTitle}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Host Mentor
              </label>
              <Input
                type="text"
                placeholder="Enter host mentor name..."
                className="rounded-xl"
                value={form.hostMentor}
                onChange={(e) => handleChange("hostMentor", e.target.value)}
              />
              {errors.hostMentor && <p className="text-red-500 text-xs mt-1">{errors.hostMentor}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <Input
                type="date"
                className="rounded-xl"
                value={form.startDate}
                onChange={(e) => handleChange("startDate", e.target.value)}
              />
              {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
            </div>
            {["Webinar", "Workshop", "Bootcamp", "Hackathon"].includes(form.eventType) && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time
                  </label>
                  <TimeInput
                    value={form.startTime}
                    onChange={(value) => handleChange("startTime", value)}
                    period={form.startPeriod}
                    onPeriodChange={(period) => handleChange("startPeriod", period)}
                  />
                  {errors.startTime && <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time
                  </label>
                  <TimeInput
                    value={form.endTime}
                    onChange={(value) => handleChange("endTime", value)}
                    period={form.endPeriod}
                    onPeriodChange={(period) => handleChange("endPeriod", period)}
                  />
                  {errors.endTime && <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>}
                </div>
              </>
            )}
            {form.eventType === "Internship" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Months
                  </label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="Months"
                    className="rounded-xl w-24"
                    value={form.durationMonths}
                    onChange={(e) => handleChange("durationMonths", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weeks
                  </label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="Weeks"
                    className="rounded-xl w-24"
                    value={form.durationWeeks}
                    onChange={(e) => handleChange("durationWeeks", e.target.value)}
                  />
                </div>
              </>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Participants
              </label>
              <Input
                type="number"
                placeholder="100"
                min="1"
                className="rounded-xl"
                value={form.maxParticipants}
                onChange={(e) => handleChange("maxParticipants", e.target.value)}
              />
              {errors.maxParticipants && <p className="text-red-500 text-xs mt-1">{errors.maxParticipants}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Description
            </label>
            <Textarea
              placeholder="Provide detailed description of the event, learning outcomes, and expectations..."
              className="rounded-xl min-h-[120px]"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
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
                value={form.targetAudience}
                onChange={(e) => handleChange("targetAudience", e.target.value)}
              />
              {errors.targetAudience && <p className="text-red-500 text-xs mt-1">{errors.targetAudience}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
              <Textarea
                placeholder="List requirements for participants..."
                className="rounded-xl"
                rows={4}
                value={form.requirements}
                onChange={(e) => handleChange("requirements", e.target.value)}
              />
              {errors.requirements && <p className="text-red-500 text-xs mt-1">{errors.requirements}</p>}
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-s2p-primary mb-4">
              Admin Settings
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="featured"
                    className="rounded"
                    checked={form.featured}
                    onChange={(e) => handleChange("featured", e.target.checked)}
                  />
                  <label htmlFor="featured" className="text-sm text-gray-700">
                    Feature on homepage
                  </label>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="certificate"
                    className="rounded"
                    checked={form.certificate}
                    onChange={(e) => handleChange("certificate", e.target.checked)}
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

export default AddEvent;
