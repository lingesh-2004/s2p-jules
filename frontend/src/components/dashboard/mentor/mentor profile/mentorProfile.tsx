import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { UserContext } from "@/context/UserContext";
import MentorProfileHeader from "./MentorProfileHeader";
import MentorProfileProgress from "./MentorProfileProgress";
import EducationCertificatesSection from "./EducationCertificatesSection";
import MentorCertificatesSection from "./MentorCertificatesSection";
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

  // Fetch mentor data from backend and update all profile sections
  const fetchMentorData = async () => {
    if (!user?.email) return;
    const res = await fetch(
      `/api/mentors/by-email/${encodeURIComponent(user.email)}`
    );
    if (!res.ok) return;
    const data = await res.json();
    setMentorData({
      name: data.fullName || "",
      email: data.email || "",
      phone: data.phone || "",
      designation: data.jobTitle || "",
      institution: data.company || "",
      yearsOfExperience: Number(data.yearsOfExperience) || 0,
      bio: data.about || data.bio || "",
      expertise: Array.isArray(data.expertise)
        ? data.expertise
        : data.expertise
        ? [data.expertise]
        : [],
      mentorshipAreas: Array.isArray(data.mentorshipAreas)
        ? data.mentorshipAreas
        : [],
      linkedinUrl: data.linkedin || "",
      calendlyUrl: data.calendlyUrl || "",
      hourlyRate: data.hourlyRate || 0,
      currency: data.currency || "USD",
      languages: data.languages
        ? Array.isArray(data.languages)
          ? data.languages
          : [data.languages]
        : [],
      location: data.location || "",
      timeZone: data.timeZone || "",
      profileImage: data.profileImage || "",
      bannerImage: data.bannerImage || "",
    });
    // Also update experience, education, certificates, highlights
    if (Array.isArray(data.professionalExperience))
      setExperienceData(data.professionalExperience);
    if (Array.isArray(data.education)) setEducationData(data.education);
    if (Array.isArray(data.certificates)) setCertificates(data.certificates);
    setHighlights(
      Array.isArray(data.professionalHighlights)
        ? data.professionalHighlights
        : []
    );
  };

  useEffect(() => {
    fetchMentorData();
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
        // Debug: log backend data
        console.log("Mentor backend data:", data);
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
        setHighlights(
          Array.isArray(data.professionalHighlights)
            ? data.professionalHighlights
            : []
        );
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }
  if (isError || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Failed to load mentor profile.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <MentorProfileHeader
              mentorData={mentorData}
              onUpdateMentor={() => refetch()}
            />
            <ProfessionalExperience
              experienceData={experienceData}
              onUpdateExperience={async (newExp) => {
                if (!user?.email) return;
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ professionalExperience: newExp }),
                  }
                );
                refetch();
              }}
            />
            <EducationCertificatesSection
              educationData={educationData}
              certificates={[]}
              onUpdateEducation={async (newEdu) => {
                if (!user?.email) return;
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ education: newEdu }),
                  }
                );
                refetch();
              }}
              onUpdateCertificates={() => {}}
            />
            <MentorCertificatesSection
              certificates={certificates}
              onUpdateCertificates={async (newCerts) => {
                if (!user?.email) return;
                // Send all required mentor fields to avoid backend validation errors
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      fullName: mentorData.name || "",
                      name: mentorData.name || "",
                      email: mentorData.email || user.email,
                      phone: mentorData.phone || "",
                      jobTitle: mentorData.designation || "",
                      company: mentorData.institution || "",
                      yearsOfExperience: mentorData.yearsOfExperience || 0,
                      profileImage: mentorData.profileImage || "",
                      bannerImage: mentorData.bannerImage || "",
                      bio: mentorData.bio || "",
                      expertise: mentorData.expertise || [],
                      mentorshipAreas: mentorData.mentorshipAreas || [],
                      linkedinUrl: mentorData.linkedinUrl || "",
                      calendlyUrl: mentorData.calendlyUrl || "",
                      hourlyRate: mentorData.hourlyRate || 0,
                      currency: mentorData.currency || "USD",
                      languages: mentorData.languages || [],
                      location: mentorData.location || "",
                      timeZone: mentorData.timeZone || "",
                      status: "approval pending",
                      professionalExperience: experienceData,
                      education: educationData,
                      certificates: newCerts,
                      professionalHighlights: highlights,
                    }),
                  }
                );
                refetch();
              }}
            />
            <MentorHighlightsSection
              highlights={highlights}
              onUpdateHighlights={async (newHighlights) => {
                if (!user?.email) return;
                // Sanitize professionalHighlights before sending
                const sanitizedHighlights = newHighlights.map((h) => ({
                  id: h.id,
                  title: h.title,
                  description: h.description,
                  date: h.date,
                  type: h.type,
                  tags: Array.isArray(h.tags) ? h.tags : [],
                  images: Array.isArray(h.images) ? h.images : [],
                  link: h.link || "",
                }));
                await fetch(
                  `/api/mentors/by-email/${encodeURIComponent(user.email)}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      fullName: mentorData.name || "",
                      name: mentorData.name || "",
                      email: mentorData.email || user.email,
                      phone: mentorData.phone || "",
                      designation: mentorData.designation || "",
                      institution: mentorData.institution || "",
                      yearsOfExperience: mentorData.yearsOfExperience || 0,
                      profileImage: mentorData.profileImage || "",
                      bannerImage: mentorData.bannerImage || "",
                      bio: mentorData.bio || "",
                      expertise: mentorData.expertise || [],
                      mentorshipAreas: mentorData.mentorshipAreas || [],
                      linkedinUrl: mentorData.linkedinUrl || "",
                      calendlyUrl: mentorData.calendlyUrl || "",
                      hourlyRate: mentorData.hourlyRate || 0,
                      currency: mentorData.currency || "USD",
                      languages: mentorData.languages || [],
                      location: mentorData.location || "",
                      timeZone: mentorData.timeZone || "",
                      status: "approval pending",
                      professionalExperience: experienceData,
                      education: educationData,
                      certificates: certificates,
                      professionalHighlights: sanitizedHighlights,
                    }),
                  }
                );
                refetch();
              }}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 flex flex-col items-center">
              {/* Sticky profile photo */}
              {mentorData.profileImage && (
                <div className="mb-6">
                  <img
                    src={mentorData.profileImage}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary shadow-lg"
                  />
                </div>
              )}
              <MentorProfileProgress
                mentorData={mentorData}
                experienceCount={experienceData.length}
                educationCount={educationData.length}
                certificatesCount={certificates.length}
                highlightsCount={highlights.length}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorProfile;
