import React, { useState } from "react";
import { ProfessionalExperience } from "@/types/mentor";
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
import { useUser } from "@/context/UserContext";

interface MentorProfileHeaderProps {
  mentorData: MentorData;
  onUpdateMentor: (data: MentorData) => void;
  viewOnly?: boolean;
}

const MentorProfileHeader: React.FC<MentorProfileHeaderProps> = ({
  mentorData,
  onUpdateMentor,
  viewOnly = false,
}) => {
  const { setUser } = useUser();
  // Save all profile edits
  const handleSave = async () => {
    if (editData.email) {
      const backendData = {
        fullName: editData.name,
        email: editData.email,
        phone: editData.phone,
        designation: editData.designation,
        institution: editData.institution,
        yearsOfExperience: editData.yearsOfExperience,
        bio: editData.bio,
        expertise: editData.expertise,
        mentorshipAreas: editData.mentorshipAreas,
        linkedinUrl: editData.linkedinUrl,
        calendlyUrl: editData.calendlyUrl,
        hourlyRate: editData.hourlyRate,
        currency: editData.currency,
        languages: editData.languages,
        location: editData.location,
        timeZone: editData.timeZone,
        profileImage: editData.profileImage,
        bannerImage: editData.bannerImage,
        professionalExperience: editData.professionalExperience,
      };
      await fetch(
        `/api/mentors/by-email/${encodeURIComponent(editData.email)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(backendData),
        }
      );
      // Fetch latest data from backend and update parent state
      const res = await fetch(
        `/api/mentors/by-email/${encodeURIComponent(editData.email)}`
      );
      if (res.ok) {
        const latest = await res.json();
        onUpdateMentor({
          name: latest.fullName || "",
          email: latest.email || "",
          phone: latest.phone || "",
          designation: latest.designation || latest.jobTitle || "",
          institution: latest.institution || latest.company || "",
          yearsOfExperience: Number(latest.yearsOfExperience) || 0,
          bio: latest.bio || latest.about || "",
          expertise: Array.isArray(latest.expertise)
            ? latest.expertise
            : latest.expertise
            ? [latest.expertise]
            : [],
          mentorshipAreas: Array.isArray(latest.mentorshipAreas)
            ? latest.mentorshipAreas
            : [],
          linkedinUrl: latest.linkedinUrl || latest.linkedin || "",
          calendlyUrl: latest.calendlyUrl || "",
          hourlyRate: latest.hourlyRate || 0,
          currency: latest.currency || "USD",
          languages: latest.languages
            ? Array.isArray(latest.languages)
              ? latest.languages
              : [latest.languages]
            : [],
          location: latest.location || "",
          timeZone: latest.timeZone || "",
          profileImage: latest.profileImage || "",
          bannerImage: latest.bannerImage || "",
          professionalExperience: Array.isArray(latest.professionalExperience)
            ? latest.professionalExperience
            : [],
        });
        // Also update user context so login avatar updates
        setUser((prev) => {
          console.log(
            "MentorProfileHeader: setUser called with profileImage:",
            latest.profileImage
          );
          return prev
            ? { ...prev, profileImage: latest.profileImage || "" }
            : prev;
        });
      }
    }
    setIsEditing(false);
  };
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(mentorData);
  // Always sync local editData with parent mentorData when it changes
  React.useEffect(() => {
    setEditData(mentorData);
  }, [mentorData]);
  const [newExpertise, setNewExpertise] = useState("");
  const [newMentorshipArea, setNewMentorshipArea] = useState("");
  const [uploading, setUploading] = useState(false);
  // Professional Experience state
  const [expEditIndex, setExpEditIndex] = useState<number | null>(null);
  const [expForm, setExpForm] = useState<ProfessionalExperience>({
    id: "",
    position: "",
    company: "",
    startDate: "",
    endDate: "",
    current: false,
    responsibilities: [],
    achievements: [],
  });

  // Handle profile image upload
  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const imageData = reader.result as string;
      setEditData((prev) => ({
        ...prev,
        profileImage: imageData,
      }));
      // Persist to backend
      if (editData.email) {
        await fetch(
          `/api/mentors/by-email/${encodeURIComponent(editData.email)}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ profileImage: imageData }),
          }
        );
        // Fetch latest data and update parent state
        const res = await fetch(
          `/api/mentors/by-email/${encodeURIComponent(editData.email)}`
        );
        if (res.ok) {
          const latest = await res.json();
          onUpdateMentor({
            ...editData,
            profileImage: latest.profileImage || imageData,
          });
        }
      }
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  // Always prefill expForm with latest mentorData when editing
  React.useEffect(() => {
    if (
      expEditIndex !== null &&
      mentorData.professionalExperience &&
      mentorData.professionalExperience[expEditIndex]
    ) {
      const exp = mentorData.professionalExperience[expEditIndex];
      setExpForm({
        ...exp,
        responsibilities: Array.isArray(exp.responsibilities)
          ? exp.responsibilities
          : typeof exp.responsibilities === "string"
          ? (exp.responsibilities as string).split(",")
          : [],
        achievements: Array.isArray(exp.achievements)
          ? exp.achievements
          : typeof exp.achievements === "string"
          ? (exp.achievements as string).split(",")
          : [],
      });
    }
  }, [expEditIndex, mentorData.professionalExperience]);

  // Always prefill expForm when editing an experience
  React.useEffect(() => {
    if (
      expEditIndex !== null &&
      mentorData.professionalExperience &&
      mentorData.professionalExperience[expEditIndex]
    ) {
      const exp = mentorData.professionalExperience[expEditIndex];
      setExpForm({
        ...exp,
        responsibilities: Array.isArray(exp.responsibilities)
          ? exp.responsibilities
          : typeof exp.responsibilities === "string"
          ? (exp.responsibilities as string).split(",")
          : [],
        achievements: Array.isArray(exp.achievements)
          ? exp.achievements
          : typeof exp.achievements === "string"
          ? (exp.achievements as string).split(",")
          : [],
      });
    }
  }, [expEditIndex, mentorData.professionalExperience]);

  // Add new experience
  const handleAddExperience = async () => {
    const newExp = { ...expForm, id: Date.now().toString() };
    const updated = {
      ...editData,
      professionalExperience: [
        ...(editData.professionalExperience || []),
        newExp,
      ],
    };
    setEditData(updated);
    // Update backend
    await fetch(`/api/mentors/by-email/${encodeURIComponent(editData.email)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        professionalExperience: updated.professionalExperience,
      }),
    });
    // Reset form after backend update
    setExpForm({
      id: "",
      position: "",
      company: "",
      startDate: "",
      endDate: "",
      current: false,
      responsibilities: [],
      achievements: [],
    });
    setExpEditIndex(null);
  };

  // Edit existing experience
  const handleEditExperience = async () => {
    if (expEditIndex === null) return;
    const updatedList = [...(editData.professionalExperience || [])];
    updatedList[expEditIndex] = { ...expForm };
    const updated = {
      ...editData,
      professionalExperience: updatedList,
    };
    setEditData(updated);
    // Update backend with the full updated professionalExperience array
    await fetch(`/api/mentors/by-email/${encodeURIComponent(editData.email)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        professionalExperience: updated.professionalExperience,
      }),
    });
    // Reset form after backend update
    setExpEditIndex(null);
    setExpForm({
      id: "",
      position: "",
      company: "",
      startDate: "",
      endDate: "",
      current: false,
      responsibilities: [],
      achievements: [],
    });
  };

  // Prefill form for editing
  const startEditExperience = (index: number) => {
    setExpEditIndex(index);
    setExpForm(editData.professionalExperience[index]);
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
        <div className="h-48 rounded-t-xl bg-gradient-to-r from-s2p-primary to-s2p-lavender">
          <div className="absolute inset-0 bg-gradient-to-r from-s2p-primary to-s2p-lavender opacity-80 rounded-t-xl"></div>
        </div>

        {/* Profile Picture */}
        <div className="absolute -bottom-16 left-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-background shadow-strong overflow-hidden border-4 border-background">
              {editData.profileImage ? (
                <img
                  src={editData.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full gradient-secondary flex items-center justify-center text-2xl font-bold text-primary">
                  {editData.name.charAt(0)}
                </div>
              )}
            </div>
            <label className="absolute bottom-2 right-2 bg-primary text-primary-foreground rounded-full p-2 shadow-medium hover:bg-primary/90 transition-colors cursor-pointer">
              <Camera className="w-4 h-4" />
              <input
                type="file"
                accept="image/png, image/jpeg, image/jpg"
                style={{ display: "none" }}
                onChange={handleProfileImageChange}
                disabled={uploading}
              />
            </label>
            {uploading && (
              <div className="absolute bottom-2 left-2 text-xs bg-background px-2 py-1 rounded shadow">
                Uploading...
              </div>
            )}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge
            variant="secondary"
            className="bg-amber-100 text-amber-800 border-amber-200"
          >
            <Award className="w-3 h-3 mr-1 text-amber-500" />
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

        {!viewOnly && (
          <Button
            onClick={() => setIsEditing(!isEditing)}
            className="absolute bottom-4 right-4 bg-background/90 text-foreground hover:bg-background shadow-medium"
            size="sm"
          >
            <Edit3 className="w-4 h-4 mr-2" />
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        )}
      </div>

      {/* Profile Content */}
      <div className="pt-20">
        {isEditing ? (
          <div className="space-y-6">
            {/* Professional Experience Section */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Professional Experience
              </h3>
              {(editData.professionalExperience || []).map((exp, idx) => (
                <div key={exp.id} className="mb-2 p-2 border rounded">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold">{exp.position}</span> at{" "}
                      <span>{exp.company}</span>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <Button size="sm" onClick={() => startEditExperience(idx)}>
                      Edit
                    </Button>
                  </div>
                  <div className="text-sm">
                    Responsibilities: {exp.responsibilities.join(", ")}
                  </div>
                  {exp.achievements?.length > 0 && (
                    <div className="text-xs">
                      Achievements: {exp.achievements.join(", ")}
                    </div>
                  )}
                </div>
              ))}
              {/* Add/Edit Form */}
              <div className="mt-4 p-2 border rounded">
                <input
                  className="profile-input mb-2"
                  placeholder="Position"
                  value={expForm.position}
                  onChange={(e) =>
                    setExpForm({ ...expForm, position: e.target.value })
                  }
                />
                <input
                  className="profile-input mb-2"
                  placeholder="Company"
                  value={expForm.company}
                  onChange={(e) =>
                    setExpForm({ ...expForm, company: e.target.value })
                  }
                />
                <input
                  className="profile-input mb-2"
                  placeholder="Start Date"
                  value={expForm.startDate}
                  onChange={(e) =>
                    setExpForm({ ...expForm, startDate: e.target.value })
                  }
                />
                <input
                  className="profile-input mb-2"
                  placeholder="End Date"
                  value={expForm.endDate}
                  onChange={(e) =>
                    setExpForm({ ...expForm, endDate: e.target.value })
                  }
                  disabled={expForm.current}
                />
                <label className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    checked={expForm.current}
                    onChange={(e) =>
                      setExpForm({ ...expForm, current: e.target.checked })
                    }
                  />
                  <span className="ml-2">Current</span>
                </label>
                <input
                  className="profile-input mb-2"
                  placeholder="Responsibilities (comma separated)"
                  value={expForm.responsibilities.join(", ")}
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      responsibilities: e.target.value.split(","),
                    })
                  }
                />
                <input
                  className="profile-input mb-2"
                  placeholder="Achievements (comma separated)"
                  value={expForm.achievements?.join(", ") || ""}
                  onChange={(e) =>
                    setExpForm({
                      ...expForm,
                      achievements: e.target.value.split(","),
                    })
                  }
                />
                {expEditIndex === null ? (
                  <Button onClick={handleAddExperience} className="mt-2">
                    Add Experience
                  </Button>
                ) : (
                  <Button onClick={handleEditExperience} className="mt-2">
                    Save Edit
                  </Button>
                )}
              </div>
            </div>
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
              <div className="w-full">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {mentorData.name}
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                  <p className="text-xl text-primary font-semibold">
                    {mentorData.designation}
                  </p>
                  <p className="text-base text-muted-foreground">
                    {mentorData.institution}
                  </p>
                  <p className="text-base text-muted-foreground">
                    {mentorData.yearsOfExperience}+ years experience
                  </p>
                  <p className="text-base text-muted-foreground">
                    <Mail className="inline w-4 h-4 mr-1" />
                    {mentorData.email}
                  </p>
                  {mentorData.phone && (
                    <p className="text-base text-muted-foreground">
                      <Phone className="inline w-4 h-4 mr-1" />
                      {mentorData.phone}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-2xl font-bold text-primary">
                  {mentorData.hourlyRate && `$${mentorData.hourlyRate}/hr`}
                </div>
              </div>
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
                <h3 className="font-semibold text-foreground mb-3">About</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {mentorData.bio}
                </p>
              </div>
            )}

            {mentorData.professionalHighlights &&
              mentorData.professionalHighlights.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-foreground mb-3">
                    Professional Highlights
                  </h3>
                  <div className="space-y-2">
                    {mentorData.professionalHighlights.map((highlight) => (
                      <div
                        key={highlight.id}
                        className="flex flex-col md:flex-row md:items-center md:gap-4"
                      >
                        <span className="font-medium text-primary">
                          {highlight.title}
                        </span>
                        <span className="text-muted-foreground">
                          {highlight.description}
                        </span>
                        <span className="text-muted-foreground">
                          {highlight.date}
                        </span>
                        {highlight.tags && highlight.tags.length > 0 && (
                          <span className="text-muted-foreground">
                            Tags: {highlight.tags.join(", ")}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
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
