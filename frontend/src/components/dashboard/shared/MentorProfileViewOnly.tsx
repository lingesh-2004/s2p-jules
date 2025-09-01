import React, { useState, useEffect } from "react";
import MentorProfileHeader from "../mentor/mentor profile/MentorProfileHeader";
import MentorProfileProgress from "../mentor/mentor profile/MentorProfileProgress";
import EducationCertificatesSection from "../mentor/mentor profile/EducationCertificatesSection";
import MentorCertificatesSection from "../mentor/mentor profile/MentorCertificatesSection";
import MentorHighlightsSection from "../mentor/mentor profile/MentorHighlightsSection";
import ProfessionalExperience from "../mentor/mentor profile/ProfessionalExperience";
import {
  MentorData,
  ProfessionalExperience as ProfessionalExperienceType,
  Education,
  Certificate,
  MentorHighlight,
} from "@/types/mentor";

interface MentorProfileViewOnlyProps {
  mentorEmail?: string;
}

const MentorProfileViewOnly: React.FC<MentorProfileViewOnlyProps> = ({
  mentorEmail,
}) => {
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
  const [experienceData, setExperienceData] = useState<
    ProfessionalExperienceType[]
  >([]);
  const [educationData, setEducationData] = useState<Education[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [highlights, setHighlights] = useState<MentorHighlight[]>([]);

  useEffect(() => {
    if (!mentorEmail) return;
    fetch(`/api/admin/mentors/by-email/${encodeURIComponent(mentorEmail)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setMentorData({
          name: data.fullName || "",
          email: data.email || "",
          phone: data.phone || "",
          designation: data.jobTitle || "",
          institution: data.company || "",
          yearsOfExperience: Number(data.yearsOfExperience) || 0,
          bio: data.about || data.bio || "",
          expertise:
            Array.isArray(data.expertise) && data.expertise.length > 0
              ? data.expertise
              : [],
          mentorshipAreas:
            Array.isArray(data.mentorshipAreas) &&
            data.mentorshipAreas.length > 0
              ? data.mentorshipAreas
              : [],
          linkedinUrl: data.linkedin || "",
          calendlyUrl: data.calendlyUrl || "",
          hourlyRate: data.hourlyRate || 0,
          currency: data.currency || "USD",
          languages:
            data.languages && data.languages.length > 0
              ? Array.isArray(data.languages)
                ? data.languages
                : [data.languages]
              : [],
          location: data.location || "",
          timeZone: data.timeZone || "",
          profileImage: data.profileImage || "",
          bannerImage: data.bannerImage || "",
        });
        if (Array.isArray(data.professionalExperience))
          setExperienceData(data.professionalExperience);
        if (Array.isArray(data.education)) setEducationData(data.education);
        if (Array.isArray(data.certificates))
          setCertificates(data.certificates);
        setHighlights(
          Array.isArray(data.professionalHighlights)
            ? data.professionalHighlights
            : []
        );
      })
      .catch(() => {});
  }, [mentorEmail]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <MentorProfileHeader
              mentorData={mentorData}
              onUpdateMentor={() => {}}
              viewOnly={true}
            />
            <ProfessionalExperience
              experienceData={experienceData}
              onUpdateExperience={() => {}}
              viewOnly={true}
            />
            <EducationCertificatesSection
              educationData={educationData}
              certificates={certificates}
              onUpdateEducation={() => {}}
              onUpdateCertificates={() => {}}
              viewOnly={true}
            />
            <MentorCertificatesSection
              certificates={certificates}
              onUpdateCertificates={() => {}}
              viewOnly={true}
            />
            <MentorHighlightsSection
              highlights={highlights}
              onUpdateHighlights={() => {}}
              viewOnly={true}
            />
          </div>
          {/* Sidebar removed for view-only mode */}
        </div>
      </div>
    </div>
  );
};

export default MentorProfileViewOnly;
