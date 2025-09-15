import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Mail,
  Phone,
  Briefcase,
  Globe,
  GraduationCap,
  BookOpen,
  Award,
  Users,
  Star,
  Calendar,
  MapPin,
  Linkedin,
  DollarSign,
  Languages,
  Clock,
  User,
} from "lucide-react";
// Removed AvailabilitySection import
import type {
  MentorData,
  ProfessionalExperience as ProfessionalExperienceType,
  Education,
  Certificate,
  MentorHighlight,
  MentorshipArea,
} from "@/types/mentor";

type MentorProfileViewOnlyProps = {
  mentorId: string;
};

const MentorProfileViewOnly: React.FC<MentorProfileViewOnlyProps> = ({
  mentorId,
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

  // Fetch mentor data from backend by mentorId
  const fetchMentorData = async () => {
    if (!mentorId) return;
    const res = await fetch(
      `/api/mentors/by-email/${encodeURIComponent(mentorId)}`
    );
    if (!res.ok) return;
    const data = await res.json();
    setMentorData({
      name: data.fullName || "",
      email: data.email || "",
      phone: data.phone || "",
      designation: data.designation || "",
      institution: data.institution || "",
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
  };

  useEffect(() => {
    fetchMentorData();
  }, [mentorId]);

  const [experienceData, setExperienceData] = useState<
    ProfessionalExperienceType[]
  >([]);

  // Fetch experience, education, certificates, highlights by mentorId
  useEffect(() => {
    if (!mentorId) return;
    // Experience
    fetch(`/api/mentors/by-email/${encodeURIComponent(mentorId)}/experience`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setExperienceData(data);
      });
    // Education
    fetch(`/api/mentors/by-email/${encodeURIComponent(mentorId)}/education`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setEducationData(data);
      });
    // Certificates
    fetch(`/api/mentors/by-email/${encodeURIComponent(mentorId)}/certificates`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setCertificates(data);
      });
    // Highlights
    fetch(`/api/mentors/by-email/${encodeURIComponent(mentorId)}/highlights`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setHighlights(data);
      });
  }, [mentorId]);

  const [educationData, setEducationData] = useState<Education[]>([]);

  const [certificates, setCertificates] = useState<Certificate[]>([]);

  const [highlights, setHighlights] = useState<MentorHighlight[]>([]);

  // State for certificate modal
  // Use 'any' to avoid type-only import error for now
  const [selectedCert, setSelectedCert] = useState<any>(null);

  const profileCompleted = !!(
    mentorData.profileImage &&
    mentorData.bio &&
    experienceData.length > 0 &&
    certificates.length > 0
  );

  // Loading and error UI can be handled with local state if needed

  // Loading and error UI (simple, can be improved)
  // TODO: Add loading state if needed

  return (
    <div className="min-h-screen bg-white pt-8">
      <div className="flex justify-center items-start">
        <div className="w-full max-w-4xl px-6 pb-12">
          <div className="section-card mb-8" style={{ marginTop: "1.75rem" }}>
            {/* Banner */}
            <div className="relative -mx-6 mb-6">
              <div className="h-48 rounded-t-xl bg-gradient-to-r from-s2p-primary to-s2p-lavender"></div>
              {/* Profile Picture */}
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
                        {mentorData.name?.charAt(0) || (
                          <User className="w-8 h-8" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            {/* Profile Content */}
            <div className="pt-16">
              <h1 className="text-3xl font-bold text-primary mb-2">
                {mentorData.name}
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground mb-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  <span>{mentorData.designation}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  <span>{mentorData.institution}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>{mentorData.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>{mentorData.phone}</span>
                </div>
                {mentorData.linkedinUrl && (
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-primary" />
                    <a
                      href={mentorData.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      LinkedIn
                    </a>
                  </div>
                )}
                {mentorData.calendlyUrl && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <a
                      href={mentorData.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Book a Call
                    </a>
                  </div>
                )}
                {mentorData.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{mentorData.location}</span>
                  </div>
                )}
                {mentorData.languages && mentorData.languages.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-primary" />
                    <span>{mentorData.languages.join(", ")}</span>
                  </div>
                )}
                {mentorData.hourlyRate > 0 && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span>
                      {mentorData.hourlyRate} {mentorData.currency}/hr
                    </span>
                  </div>
                )}
              </div>
              {mentorData.bio && (
                <div className="mb-4">
                  <h3 className="font-medium text-foreground mb-2">About</h3>
                  <p className="text-muted-foreground">{mentorData.bio}</p>
                </div>
              )}
              {mentorData.expertise && mentorData.expertise.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-medium text-foreground mb-2">
                    Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {mentorData.expertise.map((area, idx) => (
                      <span key={idx} className="tag-style">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {mentorData.mentorshipAreas &&
                mentorData.mentorshipAreas.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-medium text-foreground mb-2">
                      Mentorship Areas
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {mentorData.mentorshipAreas.map((area, idx) => (
                        <span key={idx} className="tag-style">
                          {typeof area === "string" ? area : area.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          </div>
          {/* Experience Section */}
          <div className="section-card mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-8 h-8 text-primary" />
              <h2 className="text-xl font-bold text-primary">
                Professional Experience
              </h2>
            </div>
            {experienceData.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No experience added yet.
              </div>
            ) : (
              <div className="space-y-4">
                {experienceData.map((exp, idx) => (
                  <div
                    key={exp.id || idx}
                    className="bg-secondary rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-foreground">
                        {exp.position}
                      </h4>
                      <span className="text-sm text-muted-foreground">
                        {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium mb-1">
                      {exp.company}
                    </p>
                    {exp.responsibilities &&
                      exp.responsibilities.length > 0 && (
                        <ul className="list-disc ml-5 text-sm text-muted-foreground mb-2">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                      )}
                    {exp.achievements && exp.achievements.length > 0 && (
                      <div className="text-xs text-muted-foreground mt-2">
                        <strong>Achievements:</strong>{" "}
                        {exp.achievements.join(", ")}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Education Section */}
          <div className="section-card mb-8">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h2 className="text-xl font-bold text-primary">Education</h2>
            </div>
            {educationData.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No education added yet.
              </div>
            ) : (
              <div className="space-y-4">
                {educationData.map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className="bg-secondary rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-foreground">
                        {edu.degree}
                      </h4>
                      <span className="text-sm text-muted-foreground">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium mb-1">
                      {edu.institution}
                    </p>
                    {edu.grade && (
                      <p className="text-sm text-muted-foreground mb-2">
                        Grade: {edu.grade}{" "}
                        {edu.gradeType ? `(${edu.gradeType})` : ""}
                      </p>
                    )}
                    {edu.highlights && (
                      <p className="text-sm text-muted-foreground">
                        {edu.highlights}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Certificates Section */}
          <div className="section-card mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-primary" />
              <h2 className="text-xl font-bold text-primary">Certificates</h2>
            </div>
            {certificates.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No certificates added yet.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {certificates.map((cert, idx) => (
                    <div
                      key={cert.id || idx}
                      className="bg-secondary rounded-lg p-4 flex flex-col items-center"
                    >
                      {cert.imageUrl && (
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="w-40 h-32 object-contain rounded border mb-2 cursor-pointer"
                          onClick={() => setSelectedCert(cert)}
                          onError={(e) => {
                            e.currentTarget.src = "/placeholder.svg";
                          }}
                        />
                      )}
                      <div className="flex justify-between items-start w-full mb-2">
                        <h4 className="font-medium text-foreground">
                          {cert.title}
                        </h4>
                        <span className="text-sm text-muted-foreground">
                          {cert.issueDate}
                        </span>
                      </div>
                      <p className="text-sm text-primary font-medium mb-1">
                        {cert.issuer}
                      </p>
                      {cert.credentialId && (
                        <p className="text-xs text-muted-foreground mb-1">
                          Credential ID: {cert.credentialId}
                        </p>
                      )}
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline block mb-1"
                        >
                          Verify
                        </a>
                      )}
                    </div>
                  ))}
                </div>
                {/* Modal Popup for Certificate */}
                {selectedCert && (
                  <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
                    onClick={() => setSelectedCert(null)}
                  >
                    <div
                      className="bg-white rounded-lg shadow-lg p-4 max-w-lg w-full relative"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                        onClick={() => setSelectedCert(null)}
                        aria-label="Close"
                      >
                        ×
                      </button>
                      {selectedCert.imageUrl && (
                        <img
                          src={selectedCert.imageUrl}
                          alt={selectedCert.title}
                          className="w-full h-64 object-contain rounded mb-4 border"
                          onError={(e) => {
                            e.currentTarget.src = "/placeholder.svg";
                          }}
                        />
                      )}
                      <div className="text-center">
                        <h3 className="text-lg font-semibold mb-1">
                          {selectedCert.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          {selectedCert.issuer}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Issued: {selectedCert.issueDate}
                        </p>
                        {selectedCert.credentialId && (
                          <p className="text-xs text-muted-foreground mb-1">
                            Credential ID: {selectedCert.credentialId}
                          </p>
                        )}
                        {selectedCert.verificationUrl && (
                          <a
                            href={selectedCert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline block mb-1"
                          >
                            Verify
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          {/* Highlights Section */}
          <div className="section-card mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Star className="w-8 h-8 text-primary" />
              <h2 className="text-xl font-bold text-primary">Highlights</h2>
            </div>
            {highlights.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No highlights added yet.
              </div>
            ) : (
              <div className="space-y-4">
                {highlights.map((highlight, idx) => (
                  <div
                    key={highlight.id || idx}
                    className="bg-secondary rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-foreground">
                        {highlight.title}
                      </h4>
                      <span className="text-sm text-muted-foreground">
                        {highlight.date}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium mb-1">
                      {highlight.type}
                    </p>
                    {highlight.description && (
                      <p className="text-sm text-muted-foreground">
                        {highlight.description}
                      </p>
                    )}
                    {highlight.tags && highlight.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {highlight.tags.map((tag, i) => (
                          <span key={i} className="tag-style">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {highlight.link && (
                      <a
                        href={highlight.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline block mt-2"
                      >
                        View More
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorProfileViewOnly;
