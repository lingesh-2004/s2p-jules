
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CreateEvent = () => {
  const [eventType, setEventType] = useState("Workshop");
  
  const eventTypes = ["Workshop", "Webinar", "Bootcamp", "Hackathon", "One-on-One"];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-2">Create New Event</h2>
        <p className="text-gray-600">Share your expertise by creating engaging events for students</p>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-s2p-primary">
                <option>Web Development</option>
                <option>Mobile Development</option>
                <option>Data Science</option>
                <option>AI/Machine Learning</option>
                <option>DevOps</option>
                <option>UI/UX Design</option>
                <option>Career Development</option>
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
                placeholder="2"
                min="0.5"
                step="0.5"
                className="rounded-xl"
              />
            </div>
          </div>
          
          {/* Capacity and Difficulty */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Participants</label>
              <Input 
                type="number"
                placeholder="25"
                min="1"
                className="rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-s2p-primary">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>All Levels</option>
              </select>
            </div>
          </div>
          
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
            <Textarea
              placeholder="Describe what participants will learn, prerequisites, and what to expect..."
              className="rounded-xl min-h-[120px]"
            />
          </div>
          
          {/* Prerequisites and Learning Outcomes */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Prerequisites</label>
              <Textarea
                placeholder="List any required knowledge or skills..."
                className="rounded-xl"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Learning Outcomes</label>
              <Textarea
                placeholder="What will participants be able to do after this event..."
                className="rounded-xl"
                rows={4}
              />
            </div>
          </div>
          
          {/* Additional Settings */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-s2p-dark-plum mb-4">Additional Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <input type="checkbox" id="recording" className="rounded" />
                <label htmlFor="recording" className="text-sm text-gray-700">Allow session recording</label>
              </div>
              <div className="flex items-center space-x-3">
                <input type="checkbox" id="materials" className="rounded" />
                <label htmlFor="materials" className="text-sm text-gray-700">Provide course materials</label>
              </div>
              <div className="flex items-center space-x-3">
                <input type="checkbox" id="certificate" className="rounded" />
                <label htmlFor="certificate" className="text-sm text-gray-700">Issue completion certificate</label>
              </div>
              <div className="flex items-center space-x-3">
                <input type="checkbox" id="qa" className="rounded" />
                <label htmlFor="qa" className="text-sm text-gray-700">Include Q&A session</label>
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
      
      {/* Tips for Success */}
      <div className="bg-gradient-to-r from-s2p-pale to-white p-6 rounded-2xl border border-s2p-lavender/30">
        <h3 className="text-xl font-bold text-s2p-dark-plum mb-4">Tips for Successful Events</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-center space-x-2">
            <span className="text-green-600">💡</span>
            <span>Choose engaging, hands-on topics that provide practical value</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-green-600">💡</span>
            <span>Keep group sizes manageable for better interaction (15-25 participants)</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-green-600">💡</span>
            <span>Provide clear learning outcomes and prerequisites</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-green-600">💡</span>
            <span>Price competitively based on duration and value provided</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default CreateEvent;
