import React from "react";
import { GraduationCap, Briefcase, Star, FileBadge } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

// --- MentorProfileHeader (view-only, inlined) ---
function MentorProfileHeader({ mentorData }) {
  return (
    <div className="section-card mb-8" style={{ marginTop: "1.75rem" }}>
      <div className="relative -mx-6 mb-6">
        <div className="h-48 rounded-t-xl bg-gradient-to-r from-s2p-primary to-s2p-lavender"></div>
        <div className="absolute -bottom-16 left-8">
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
                  {mentorData.name?.charAt(0)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="pt-16">
        <h1 className="text-3xl font-bold text-primary mb-2">
          {mentorData.name}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground mb-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{mentorData.designation}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{mentorData.institution}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{mentorData.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{mentorData.phone}</span>
          </div>
        </div>
        {mentorData.bio && (
          <div className="mb-4">
            <h3 className="font-medium text-foreground mb-2">About</h3>
            <p className="text-muted-foreground">{mentorData.bio}</p>
          </div>
        )}
        {mentorData.expertise?.length > 0 && (
          <div className="mb-4">
            <h3 className="font-medium text-foreground mb-2">Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {mentorData.expertise.map((area, idx) => (
                <span key={idx} className="tag-style">
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}
        {mentorData.mentorshipAreas?.length > 0 && (
          <div className="mb-4">
            <h3 className="font-medium text-foreground mb-2">
              Mentorship Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {mentorData.mentorshipAreas.map((area, idx) => (
                <span key={idx} className="tag-style">
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- ProfessionalExperience (view-only, inlined) ---
function ProfessionalExperience({ experienceData }) {
  return (
    <div className="section-card">
      <h2 className="text-xl font-bold mb-4">Professional Experience</h2>
      {experienceData && experienceData.length > 0 ? (
        <div className="space-y-6">
          {experienceData
            .sort(
              (a, b) =>
                new Date(b.startDate).getTime() -
                new Date(a.startDate).getTime()
            )
            .map((exp, idx) => (
              <div key={exp.id || idx} className="flex flex-row items-start">
                {/* Timeline indicator */}
                <div className="flex flex-col items-center mr-4 pt-2">
                  <div className="w-3 h-3 bg-s2p-primary rounded-full" />
                  {idx < experienceData.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-primary font-medium">
                      {exp.company}
                    </span>
                  </div>
                  {exp.responsibilities?.length > 0 &&
                    exp.responsibilities[0] && (
                      <div className="mb-3">
                        <h4 className="text-sm font-medium text-foreground mb-2">
                          Key Responsibilities:
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          {exp.responsibilities
                            .filter((resp) => resp.trim())
                            .map((resp, idx) => (
                              <li key={idx}>{resp}</li>
                            ))}
                        </ul>
                      </div>
                    )}
                  {exp.achievements && exp.achievements.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">
                        Key Achievements:
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-primary">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground min-h-[120px]">
          <Briefcase className="w-10 h-10 mb-2" />
          <p className="text-center">No professional experience added yet.</p>
        </div>
      )}
    </div>
  );
}

// --- EducationCertificatesSection (view-only, inlined) ---
function EducationSection({ educationData }) {
  return (
    <div className="section-card">
      <h2 className="text-xl font-bold mb-4">Education</h2>
      {educationData && educationData.length > 0 ? (
        <div className="space-y-6">
          {educationData
            .sort((a, b) => (b.year || "").localeCompare(a.year || ""))
            .map((edu, idx) => (
              <div key={edu.id || idx} className="flex flex-row items-start">
                {/* Timeline indicator: cap icon */}
                <div className="flex flex-col items-center mr-4 pt-2">
                  <GraduationCap className="w-6 h-6 text-s2p-primary bg-white rounded-full shadow p-1" />
                  {idx < educationData.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {edu.year}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-primary font-medium">
                      {edu.institution}
                    </span>
                  </div>
                  {edu.highlights && (
                    <div className="text-sm text-muted-foreground mt-2">
                      {edu.highlights}
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground min-h-[120px]">
          <GraduationCap className="w-10 h-10 mb-2" />
          <p className="text-center">No education data.</p>
        </div>
      )}
    </div>
  );
}

// --- MentorCertificatesSection (view-only, inlined) ---
function MentorCertificatesSection({ certificates }) {
  const [previewImg, setPreviewImg] = React.useState(null);
  return (
    <div className="section-card">
      <h2 className="text-xl font-bold mb-4">Mentor Certificate Gallery</h2>
      {certificates && certificates.length > 0 ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="border rounded p-2">
                <img
                  src={cert.imageUrl || "/placeholder.svg"}
                  alt={cert.title}
                  className="w-full h-32 object-cover rounded cursor-pointer"
                  onClick={() =>
                    setPreviewImg(cert.imageUrl || "/placeholder.svg")
                  }
                />
                <div className="font-semibold mt-2">{cert.title}</div>
                <div className="text-muted-foreground">{cert.issuer}</div>
              </div>
            ))}
          </div>
          {previewImg && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
              onClick={() => setPreviewImg(null)}
            >
              <div
                className="relative bg-transparent"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={previewImg}
                  alt="preview"
                  className="max-w-[90vw] max-h-[80vh] rounded shadow-lg border-2 border-white"
                />
                <button
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white text-black rounded-full p-1 shadow"
                  onClick={() => setPreviewImg(null)}
                  aria-label="Close preview"
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground min-h-[120px]">
          <FileBadge className="w-10 h-10 mb-2" />
          <p className="text-center">No certificates uploaded yet.</p>
        </div>
      )}
    </div>
  );
}

// --- MentorHighlightsSection (view-only, inlined) ---
function MentorHighlightsSection({ highlights }) {
  return (
    <div className="section-card">
      <h2 className="text-xl font-bold mb-4">Professional Highlights</h2>
      {highlights && highlights.length > 0 ? (
        <div className="space-y-6">
          {highlights
            .sort(
              (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
            )
            .map((h, idx) => (
              <div key={h.id || idx} className="flex flex-row items-start">
                {/* Timeline indicator: dot icon */}
                <div className="flex flex-col items-center mr-4 pt-2">
                  <div className="w-3 h-3 bg-s2p-primary rounded-full" />
                  {idx < highlights.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {h.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {h.date}
                    </div>
                  </div>
                  <div className="text-muted-foreground text-sm mb-2">
                    {h.description}
                  </div>
                  {h.tags?.length > 0 && (
                    <div className="mt-1">
                      <strong>Tags:</strong> {h.tags.join(", ")}
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground min-h-[120px]">
          <Star className="w-10 h-10 mb-2" />
          <p className="text-center">No professional highlights added yet.</p>
        </div>
      )}
    </div>
  );
}

// --- Type definitions (simplified, adjust as needed) ---
type MentorData = {
  name: string;
  email: string;
  phone: string;
  designation: string;
  institution: string;
  yearsOfExperience: number;
  bio: string;
  expertise: string[];
  mentorshipAreas: string[];
  linkedinUrl: string;
  calendlyUrl: string;
  hourlyRate: number;
  currency: string;
  languages: string[];
  location: string;
  timeZone: string;
  profileImage: string;
  bannerImage: string;
};
type ProfessionalExperienceType = {
  id: string;
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string[];
  achievements: string[];
};
type Education = {
  id: string;
  degree: string;
  institution: string;
  year: string;
  highlights?: string;
};
type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  imageUrl?: string;
};
type MentorHighlight = {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
};


type MentorProfileViewOnlyProps = {
  mentorId: string;
};

const MentorProfileViewOnly = ({ mentorId }: MentorProfileViewOnlyProps) => {
  // Fetch mentor profile
  const {
    data: mentorData,
    isLoading: isMentorLoading,
    isError: isMentorError,
    error: mentorError,
  } = useQuery<MentorData, Error>({
    queryKey: ["mentor-profile", mentorId],
    queryFn: async () => {
      const res = await fetch(`/api/mentors/${mentorId}`);
      if (!res.ok) throw new Error("Failed to fetch mentor profile");
      return res.json();
    },
    enabled: !!mentorId,
  });

  // Fetch experience
  const {
    data: experienceData,
    isLoading: isExpLoading,
    isError: isExpError,
    error: expError,
  } = useQuery<ProfessionalExperienceType[], Error>({
    queryKey: ["mentor-experience", mentorId],
    queryFn: async () => {
      const res = await fetch(`/api/mentors/${mentorId}/experience`);
      if (!res.ok) throw new Error("Failed to fetch experience");
      return res.json();
    },
    enabled: !!mentorId,
  });

  // Fetch education
  const {
    data: educationData,
    isLoading: isEduLoading,
    isError: isEduError,
    error: eduError,
  } = useQuery<Education[], Error>({
    queryKey: ["mentor-education", mentorId],
    queryFn: async () => {
      const res = await fetch(`/api/mentors/${mentorId}/education`);
      if (!res.ok) throw new Error("Failed to fetch education");
      return res.json();
    },
    enabled: !!mentorId,
  });

  // Fetch certificates
  const {
    data: certificates,
    isLoading: isCertLoading,
    isError: isCertError,
    error: certError,
  } = useQuery<Certificate[], Error>({
    queryKey: ["mentor-certificates", mentorId],
    queryFn: async () => {
      const res = await fetch(`/api/mentors/${mentorId}/certificates`);
      if (!res.ok) throw new Error("Failed to fetch certificates");
      return res.json();
    },
    enabled: !!mentorId,
  });

  // Fetch highlights
  const {
    data: highlights,
    isLoading: isHighlightsLoading,
    isError: isHighlightsError,
    error: highlightsError,
  } = useQuery<MentorHighlight[], Error>({
    queryKey: ["mentor-highlights", mentorId],
    queryFn: async () => {
      const res = await fetch(`/api/mentors/${mentorId}/highlights`);
      if (!res.ok) throw new Error("Failed to fetch highlights");
      return res.json();
    },
    enabled: !!mentorId,
  });

  // Loading and error states
  if (
    isMentorLoading ||
    isExpLoading ||
    isEduLoading ||
    isCertLoading ||
    isHighlightsLoading
  ) {
    return <div className="text-center py-12 text-muted-foreground">Loading...</div>;
  }
  if (
    isMentorError ||
    isExpError ||
    isEduError ||
    isCertError ||
    isHighlightsError
  ) {
    return (
      <div className="text-center py-12 text-red-500">
        {mentorError?.message || expError?.message || eduError?.message || certError?.message || highlightsError?.message}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      {mentorData && <MentorProfileHeader mentorData={mentorData} />}
      {experienceData && <ProfessionalExperience experienceData={experienceData} />}
      {educationData && <EducationSection educationData={educationData} />}
      {certificates && <MentorCertificatesSection certificates={certificates} />}
      {highlights && <MentorHighlightsSection highlights={highlights} />}
    </div>
  );
};

export default MentorProfileViewOnly;
