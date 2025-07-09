
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const AddEvent = () => {
  const [eventType, setEventType] = useState("Workshop");
  
  const eventTypes = ["Workshop", "Webinar", "Hackathon", "Bootcamp", "Conference", "Networking"];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-2">Add New Event</h2>
        <p className="text-gray-600">Create and manage platform-wide events for the S2P community</p>
      </div>
      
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
                  variant={eventType === type ? "default" : "outline"}
                  onClick={() => setEventType(type)}
                  className={`${
                    eventType === type
                      ? "bg-s2p-primary text-white"
                      : "border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
                  }`}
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
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Host Mentor</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-s2p-primary">
                <option>Dr. Sarah Williams</option>
                <option>Michael Chen</option>
                <option>Dr. Alex Kumar</option>
                <option>Emily Rodriguez</option>
                <option>James Wilson</option>
              </select>
            </div>
          </div>
          
          {/* Date and Time */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <Input 
                type="date"
                className="rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
              <Input 
                type="time"
                className="rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration (hours)</label>
              <Input 
                type="number"
                placeholder="3"
                min="0.5"
                step="0.5"
                className="rounded-xl"
              />
            </div>
          </div>
          
          {/* Capacity and Settings */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Participants</label>
              <Input 
                type="number"
                placeholder="100"
                min="1"
                className="rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-s2p-primary">
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>
          
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
            <Textarea
              placeholder="Provide detailed description of the event, learning outcomes, and expectations..."
              className="rounded-xl min-h-[120px]"
            />
          </div>
          
          {/* Target Audience and Requirements */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
              <Textarea
                placeholder="Specify who this event is designed for..."
                className="rounded-xl"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
              <Textarea
                placeholder="List any prerequisites or requirements..."
                className="rounded-xl"
                rows={4}
              />
            </div>
          </div>
          
          {/* Admin Settings */}  
          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-s2p-primary mb-4">Admin Settings</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input type="checkbox" id="featured" className="rounded" />
                  <label htmlFor="featured" className="text-sm text-gray-700">Feature on homepage</label>
                </div>
      
                
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input type="checkbox" id="certificate" className="rounded" />
                  <label htmlFor="certificate" className="text-sm text-gray-700">Award certificates</label>
                </div>
                
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-4 pt-6">
            <Button 
              type="submit"
              className="flex-1 bg-s2p-primary hover:bg-s2p-medium text-white py-3 rounded-xl text-lg font-semibold"
            >
              Create Event
            </Button>
            <Button 
              type="button"
              variant="outline"
              className="flex-1 border-gray-300 text-gray-700 py-3 rounded-xl text-lg"
            >
              Save as Draft
            </Button>
          </div>
        </form>
      </div>
      
      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="text-3xl font-bold text-s2p-primary mb-2">47</div>
          <div className="text-gray-600">Total Events</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="text-3xl font-bold text-green-600 mb-2">12</div>
          <div className="text-gray-600">This Month</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="text-3xl font-bold text-blue-600 mb-2">1,247</div>
          <div className="text-gray-600">Total Registrations</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="text-3xl font-bold text-orange-600 mb-2">89%</div>
          <div className="text-gray-600">Avg Attendance</div>
        </div>
      </div>
    </div>
  );
};

export default AddEvent;
