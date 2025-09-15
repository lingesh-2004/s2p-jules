import React, { useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { UserContext } from "@/context/UserContext";
import MentorProfileHeader from "./MentorProfileHeader";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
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

  const {
    data: mentorData,
    isLoading,
    isError,
    refetch,
  } = useQuery<MentorData>({
    queryKey: ["mentorProfile", user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const res = await fetch(
        `/api/mentors/by-email/${encodeURIComponent(user.email)}`
      );
      if (!res.ok) throw new Error("Failed to fetch mentor data");
      return res.json();
    },
    enabled: !!user?.email,
  });

  const experienceData = mentorData?.professionalExperience || [];
  const educationData = mentorData?.education || [];
  const certificates = mentorData?.certificates || [];
  const highlights = mentorData?.professionalHighlights || [];

  const profileCompleted = !!(
    mentorData?.profileImage &&
    mentorData?.bio &&
    experienceData.length > 0 &&
    certificates.length > 0
  );

  // Loading and error UI can be handled with local state if needed

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">Failed to load profile data.</p>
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
              onUpdateMentor={refetch}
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
