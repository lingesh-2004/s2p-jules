import React, { useState } from "react";
import {
  Camera,
  Edit3,
  MapPin,
  Mail,
  Phone,
  Building,
  Calendar,
  Globe,
  Plus,
  X,
  Star,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
// Removed profileBanner import
import { MentorData, MentorshipArea } from "@/types/mentor";

interface MentorProfileHeaderProps {
  mentorData: MentorData;
  onUpdateMentor: (data: MentorData) => void;
}

const MentorProfileHeader: React.FC<MentorProfileHeaderProps> = ({
  mentorData,
  onUpdateMentor,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(mentorData);
  const [newExpertise, setNewExpertise] = useState("");
  const [newMentorshipArea, setNewMentorshipArea] = useState("");

  const handleSave = () => {
    onUpdateMentor(editData);
    setIsEditing(false);
  };

  const addExpertise = () => {
    if (
      newExpertise.trim() &&
      !editData.expertise.includes(newExpertise.trim())
    ) {
      setEditData({
        ...editData,
        expertise: [...editData.expertise, newExpertise.trim()],
      });
      setNewExpertise("");
    }
  };

  const removeExpertise = (expertise: string) => {
    setEditData({
      ...editData,
      expertise: editData.expertise.filter((e) => e !== expertise),
    });
  };

  const addMentorshipArea = () => {
    if (newMentorshipArea.trim()) {
      const newArea: MentorshipArea = {
        id: Date.now().toString(),
        name: newMentorshipArea.trim(),
        category: "career",
      };
      setEditData({
        ...editData,
        mentorshipAreas: [...editData.mentorshipAreas, newArea],
      });
      setNewMentorshipArea("");
    }
  };

  const removeMentorshipArea = (id: string) => {
    setEditData({
      ...editData,
      mentorshipAreas: editData.mentorshipAreas.filter(
        (area) => area.id !== id
      ),
    });
  };

  return (
    <div className="section-card mb-8">
      {/* Banner */}
      <div className="relative -m-6 mb-6">
        <div className="h-48 rounded-t-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-80 rounded-t-xl"></div>
        </div>

        {/* Profile Picture */}
        <div className="absolute -bottom-16 left-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-background shadow-strong overflow-hidden border-4 border-background">
              {mentorData.profileImage ? (
                <img
                  src={mentorData.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full gradient-secondary flex items-center justify-center text-2xl font-bold text-primary">
                  {mentorData.name.charAt(0)}
                </div>
              )}
            </div>
            <button className="absolute bottom-2 right-2 bg-primary text-primary-foreground rounded-full p-2 shadow-medium hover:bg-primary/90 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary border-primary/20"
          >
            <Award className="w-3 h-3 mr-1" />
            Verified Mentor
          </Badge>
          {mentorData.yearsOfExperience >= 10 && (
            <Badge
              variant="secondary"
              className="bg-amber-100 text-amber-800 border-amber-200"
            >
              <Star className="w-3 h-3 mr-1" />
              Gold Mentor
            </Badge>
          )}
        </div>

        <Button
          onClick={() => setIsEditing(!isEditing)}
          className="absolute bottom-4 right-4 bg-background/90 text-foreground hover:bg-background shadow-medium"
          size="sm"
        >
          <Edit3 className="w-4 h-4 mr-2" />
          {isEditing ? "Cancel" : "Edit Profile"}
        </Button>
      </div>

      {/* Profile Content */}
      <div className="pt-20">
        {isEditing ? (
          <div className="space-y-6">
            <input
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
              className="profile-input text-2xl font-bold"
              placeholder="Full Name"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                value={editData.designation}
                onChange={(e) =>
                  setEditData({ ...editData, designation: e.target.value })
                }
                className="profile-input"
                placeholder="Designation/Title"
              />
              <input
                value={editData.institution}
                onChange={(e) =>
                  setEditData({ ...editData, institution: e.target.value })
                }
                className="profile-input"
                placeholder="Company/Institution"
              />
              <input
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                className="profile-input"
                placeholder="Email"
                type="email"
              />
              <input
                value={editData.phone || ""}
                onChange={(e) =>
                  setEditData({ ...editData, phone: e.target.value })
                }
                className="profile-input"
                placeholder="Phone Number"
              />
              <input
                value={editData.yearsOfExperience}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    yearsOfExperience: parseInt(e.target.value) || 0,
                  })
                }
                className="profile-input"
                placeholder="Years of Experience"
                type="number"
              />
              <input
                value={editData.location}
                onChange={(e) =>
                  setEditData({ ...editData, location: e.target.value })
                }
                className="profile-input"
                placeholder="Location"
              />
            </div>

            {/* Expertise Areas */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Areas of Expertise
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {editData.expertise.map((area, index) => (
                  <span
                    key={index}
                    className="tag-style cursor-pointer"
                    onClick={() => removeExpertise(area)}
                  >
                    {area} ×
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newExpertise}
                  onChange={(e) => setNewExpertise(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addExpertise()}
                  className="profile-input flex-1"
                  placeholder="Add expertise area"
                />
                <Button onClick={addExpertise} type="button">
                  Add
                </Button>
              </div>
            </div>

            {/* Mentorship Focus Areas */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Mentorship Focus Areas
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {editData.mentorshipAreas.map((area) => (
                  <span
                    key={area.id}
                    className="tag-style cursor-pointer"
                    onClick={() => removeMentorshipArea(area.id)}
                  >
                    #{area.name} ×
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newMentorshipArea}
                  onChange={(e) => setNewMentorshipArea(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addMentorshipArea()}
                  className="profile-input flex-1"
                  placeholder="Add mentorship focus area"
                />
                <Button onClick={addMentorshipArea} type="button">
                  Add
                </Button>
              </div>
            </div>

            <textarea
              value={editData.bio}
              onChange={(e) =>
                setEditData({ ...editData, bio: e.target.value })
              }
              className="profile-input h-32 resize-none"
              placeholder="Professional Bio & Mentoring Philosophy"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                value={editData.linkedinUrl || ""}
                onChange={(e) =>
                  setEditData({ ...editData, linkedinUrl: e.target.value })
                }
                className="profile-input"
                placeholder="LinkedIn URL"
              />
              <input
                value={editData.calendlyUrl || ""}
                onChange={(e) =>
                  setEditData({ ...editData, calendlyUrl: e.target.value })
                }
                className="profile-input"
                placeholder="Calendly/Booking URL"
              />
            </div>

            <Button onClick={handleSave} className="w-full">
              Save Changes
            </Button>
          </div>
        ) : (
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {mentorData.name}
                </h1>
                <p className="text-xl text-primary font-semibold">
                  {mentorData.designation}
                </p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-2xl font-bold text-primary">
                  {mentorData.hourlyRate && `$${mentorData.hourlyRate}/hr`}
                </div>
                <div className="text-sm text-muted-foreground">
                  {mentorData.yearsOfExperience}+ years experience
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                <span>{mentorData.institution}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{mentorData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{mentorData.email}</span>
              </div>
              {mentorData.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{mentorData.phone}</span>
                </div>
              )}
            </div>

            {mentorData.expertise.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-foreground mb-3">
                  Areas of Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mentorData.expertise.map((area, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-primary/10 text-primary"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {mentorData.mentorshipAreas.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-foreground mb-3">
                  Mentorship Focus Areas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mentorData.mentorshipAreas.map((area) => (
                    <Badge
                      key={area.id}
                      variant="outline"
                      className="border-primary text-primary"
                    >
                      #{area.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {mentorData.bio && (
              <div className="mb-6">
                <h3 className="font-semibold text-foreground mb-3">
                  About & Mentoring Philosophy
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {mentorData.bio}
                </p>
              </div>
            )}

            {(mentorData.linkedinUrl || mentorData.calendlyUrl) && (
              <div className="flex gap-4 pt-4 border-t">
                {mentorData.linkedinUrl && (
                  <Button variant="outline" asChild>
                    <a
                      href={mentorData.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      LinkedIn
                    </a>
                  </Button>
                )}
                {mentorData.calendlyUrl && (
                  <Button asChild>
                    <a
                      href={mentorData.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book a Session
                    </a>
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MentorProfileHeader;
