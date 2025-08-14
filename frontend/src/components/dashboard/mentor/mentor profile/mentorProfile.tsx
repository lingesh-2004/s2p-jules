import React, { useState } from "react";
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
  // Sample initial data
  const [mentorData, setMentorData] = useState<MentorData>({
    name: "Dr. Sarah Mitchell",
    email: "sarah.mitchell@techcorp.com",
    phone: "+1 (555) 987-6543",
    designation: "Senior AI Research Director",
    institution: "TechCorp Inc.",
    yearsOfExperience: 12,
    bio: "Passionate AI researcher and mentor with over a decade of experience in machine learning, data science, and team leadership. I've guided 50+ professionals and students in their career journeys, specializing in technical mentorship and career transitions in AI/ML.",
    expertise: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Science",
      "Team Leadership",
      "Research & Development",
    ],
    mentorshipAreas: [
      { id: "1", name: "AI/ML Career Guidance", category: "career" },
      { id: "2", name: "Technical Interview Prep", category: "technical" },
      { id: "3", name: "Research Methodology", category: "academic" },
      { id: "4", name: "Leadership Skills", category: "personal" },
    ],
    linkedinUrl: "https://linkedin.com/in/sarah-mitchell-ai",
    calendlyUrl: "https://calendly.com/sarah-mitchell",
    hourlyRate: 150,
    currency: "USD",
    languages: ["English", "Spanish", "French"],
    location: "San Francisco, CA",
    timeZone: "PST",
    profileImage: "",
    bannerImage: "",
  });

  const [experienceData, setExperienceData] = useState<
    ProfessionalExperienceType[]
  >([
    {
      id: "1",
      position: "Senior AI Research Director",
      company: "TechCorp Inc.",
      startDate: "2020-01",
      endDate: "",
      current: true,
      responsibilities: [
        "Lead AI research team of 15 engineers and scientists",
        "Develop cutting-edge machine learning algorithms for autonomous systems",
        "Mentor junior researchers and establish research roadmaps",
      ],
      achievements: [
        "Published 25+ peer-reviewed papers in top-tier conferences",
        "Led development of AI system with 99.2% accuracy improvement",
      ],
    },
    {
      id: "2",
      position: "Principal ML Engineer",
      company: "DataFlow Solutions",
      startDate: "2018-03",
      endDate: "2019-12",
      current: false,
      responsibilities: [
        "Designed and implemented large-scale ML pipelines",
        "Collaborated with product teams to integrate AI features",
      ],
    },
  ]);

  const [educationData, setEducationData] = useState<Education[]>([
    {
      id: "1",
      degree: "Ph.D. Computer Science",
      institution: "Stanford University",
      year: "2018",
      grade: "4.0",
      gradeType: "GPA",
      highlights: "Specialization in Machine Learning and AI",
    },
    {
      id: "2",
      degree: "M.S. Computer Science",
      institution: "MIT",
      year: "2014",
      grade: "3.9",
      gradeType: "GPA",
    },
  ]);

  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: "1",
      title: "AWS Machine Learning Specialist",
      issuer: "Amazon Web Services",
      issueDate: "2023-06",
      credentialId: "AWS-ML-2023-001",
      verificationUrl: "https://aws.amazon.com/verification/001",
      type: "link",
    },
    {
      id: "2",
      title: "Google Cloud Professional ML Engineer",
      issuer: "Google Cloud",
      issueDate: "2023-03",
      type: "link",
    },
  ]);

  const [highlights, setHighlights] = useState<MentorHighlight[]>([
    {
      id: "1",
      title: "Keynote: Future of AI in Healthcare",
      description:
        "Delivered keynote presentation at AI Healthcare Summit 2024, discussing the transformative potential of machine learning in medical diagnosis.",
      date: "2024-03-15",
      type: "speaking",
      tags: ["AI", "Healthcare", "Keynote"],
      link: "https://youtube.com/watch?v=example",
    },
    {
      id: "2",
      title: "Best Paper Award - ICML 2024",
      description:
        'Received best paper award for "Novel Approaches to Few-Shot Learning in Medical Imaging" at International Conference on Machine Learning.',
      date: "2024-02-10",
      type: "award",
      tags: ["Research", "Machine Learning", "Award"],
    },
  ]);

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
              onUpdateExperience={setExperienceData}
            />
            <EducationCertificatesSection
              educationData={educationData}
              certificates={certificates}
              onUpdateEducation={setEducationData}
              onUpdateCertificates={setCertificates}
            />
            <MentorHighlightsSection
              highlights={highlights}
              onUpdateHighlights={setHighlights}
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
