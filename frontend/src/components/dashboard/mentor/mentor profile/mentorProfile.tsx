import React, { useState, useEffect, useContext } from "react";
import { UserContext } from "@/context/UserContext";
import MentorProfileHeader from "./MentorProfileHeader";
import MentorProfileProgress from "./MentorProfileProgress";
import EducationCertificatesSection from "./EducationCertificatesSection";
import MentorHighlightsSection from "./MentorHighlightsSection";
import ProfessionalExperience from "./ProfessionalExperience";
// Removed AvailabilitySection import
import {
  MentorData,
  ProfessionalExperience as ProfessionalExperienceType,
  Education,
  Certificate,
  MentorHighlight,
  // Removed AvailabilityData from imports
  MentorshipArea,
} from "@/types/mentor";

const MentorProfile: React.FC = () => {
  const { user } = useContext(UserContext);
  const [mentorData, setMentorData] = useState<MentorData>({
    name: "",
    email: "",
    phone: "",
    designation: "",
    institution: "",
    yearsOfExperience: 0,
    bio: "",
    expertise: [],
    mentorshipAreas: [],
    linkedinUrl: "",
    calendlyUrl: "",
    hourlyRate: 0,
    currency: "USD",
    languages: [],
    location: "",
    timeZone: "",
    profileImage: "",
    bannerImage: "",
  });

  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/mentors/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setMentorData((prev) => ({
          ...prev,
          name: data.fullName || "",
          email: data.email || "",
          phone: data.phone || "",
          designation: data.jobTitle || "",
          institution: data.company || "",
          yearsOfExperience: Number(data.yearsOfExperience) || 0,
          bio: data.about || "",
          expertise: Array.isArray(data.expertise)
            ? data.expertise
            : data.expertise
            ? [data.expertise]
            : [],
          mentorshipAreas: Array.isArray(data.focusAreas)
            ? data.focusAreas
            : [],
          linkedinUrl: data.linkedin || "",
          profileImage: data.profileImage || "",
          languages: data.languages
            ? Array.isArray(data.languages)
              ? data.languages
              : [data.languages]
            : [],
          // Add other fields as needed
        }));
      });
  }, [user]);

  const [experienceData, setExperienceData] = useState<
    ProfessionalExperienceType[]
  >([]);

  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/mentors/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        // Professional Experience
        if (Array.isArray(data.professionalExperience)) {
          setExperienceData(data.professionalExperience);
        }
        // Education
        if (Array.isArray(data.education)) {
          setEducationData(data.education);
        }
        // Certificates
        if (Array.isArray(data.certificates)) {
          setCertificates(data.certificates);
        }
        // Professional Highlights
        if (Array.isArray(data.professionalHighlights)) {
          setHighlights(data.professionalHighlights);
        }
      });
  }, [user]);

  const [educationData, setEducationData] = useState<Education[]>([]);

  const [certificates, setCertificates] = useState<Certificate[]>([]);

  const [highlights, setHighlights] = useState<MentorHighlight[]>([]);

  // Removed availabilityData state and its initialization

  const profileCompleted = !!(
    mentorData.profileImage &&
    mentorData.bio &&
    experienceData.length > 0 &&
    certificates.length > 0
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <MentorProfileHeader
              mentorData={mentorData}
              onUpdateMentor={setMentorData}
            />
            <ProfessionalExperience
              experienceData={experienceData}
              onUpdateExperience={async (newExp) => {
                setExperienceData(newExp);
                if (!user?.email) return;
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ professionalExperience: newExp }),
                  }
                );
              }}
            />
            <EducationCertificatesSection
              educationData={educationData}
              certificates={certificates}
              onUpdateEducation={async (newEdu) => {
                setEducationData(newEdu);
                if (!user?.email) return;
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ education: newEdu }),
                  }
                );
              }}
              onUpdateCertificates={async (newCerts) => {
                setCertificates(newCerts);
                if (!user?.email) return;
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ certificates: newCerts }),
                  }
                );
              }}
            />
            <MentorHighlightsSection
              highlights={highlights}
              onUpdateHighlights={async (newHighlights) => {
                setHighlights(newHighlights);
                if (!user?.email) return;
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      professionalHighlights: newHighlights,
                    }),
                  }
                );
              }}
            />
            // Removed AvailabilitySection component usage
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <MentorProfileProgress
                mentorData={mentorData}
                experienceCount={experienceData.length}
                certificatesCount={certificates.length}
                highlightsCount={highlights.length}
                // Removed availabilitySet prop from MentorProfileProgress
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorProfile;
