
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const AddEventForm = () => {
  const eventTypes = ["Workshop", "Webinar", "Hackathon", "Bootcamp", "Conference", "Networking"];

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg">
      <form className="space-y-6">
        {/* Event Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Event Type</label>
          <div className="flex flex-wrap gap-2">
            {eventTypes.map((type) => (
              <Button
                key={type}
                type="button"
                variant="outline"
                className="border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
              >
                {type}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Event Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
          <Input 
            placeholder="Enter event title..."
            className="rounded-xl"
          />
        </div>
        
        {/* Date and Time */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Date</label>
            <Input 
              type="date"
              className="rounded-xl"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Time</label>
            <Input 
              type="time"
              className="rounded-xl"
            />
          </div>
        </div>
        
        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
          <Textarea
            placeholder="Provide detailed description of the event..."
            className="rounded-xl min-h-[120px]"
          />
        </div>
        
        {/* Submit Button */}
        <Button 
          type="submit"
          className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-3 rounded-xl text-lg font-semibold"
        >
          Create Event
        </Button>
      </form>
    </div>
  );
};

export default AddEventForm;
