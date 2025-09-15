import './index.css';
import React, { useState, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { UserContext } from '@/context/UserContext';
import ProfileHeader from './ProfileHeader.tsx';
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import ProfileProgress from './ProfileProgress';
import ResumeSection from './ResumeSection';
import EducationSection from './EducationSection';
import AchievementsSection from './AchievementsSection';
import CertificatesSection from './CertificatesSection';
import { Education, Achievement, ProfileData, ResumeData, Certificate } from '@/types/profile';

const StudentProfile: React.FC = () => {
  const { user } = useContext(UserContext);
  // Use React Query to fetch all profile data at once
  const {
    data: studentData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["studentProfile", user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const res = await fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`);
      if (!res.ok) return null;
      return res.json();
    },
    enabled: !!user?.email,
  });

  // Extract and fallback for each section
  const profileData: ProfileData = {
    name: studentData?.fullName || '',
    institution: studentData?.university || '',
    course: studentData?.field || '',
    email: studentData?.email || '',
    phone: studentData?.phone || '',
    goals: studentData?.goals || '',
    about: studentData?.about || '',
    profileImage: studentData?.profileImage || '',
    areasOfInterest: studentData?.areasOfInterest || [],
    extracurriculars: studentData?.extracurriculars || [],
  };

  const resumeData: ResumeData = studentData?.resumeData || { type: null, content: '', fileName: '' };
  const educationData: Education[] = studentData?.educationData || [];
  const achievementsData: Achievement[] = studentData?.achievementsData || [];
  const certificates: Certificate[] = studentData?.certificates || [];
  
  const resumeUploaded = resumeData.type !== null;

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
      <div className="max-w-6xl mx-auto px-4 py-8">
  <div className="grid grid-cols-1 lg:grid-cols-3 relative">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4 lg:rounded-r-none">
            <ProfileHeader 
              profileData={profileData}
              onUpdateProfile={async () => {
                await refetch();
              }}
            />
            <AchievementsSection 
              achievementsData={achievementsData}
              onUpdateAchievements={async (data) => {
                if (!user?.email) return;
                // Ensure all required fields are present and match backend schema
                const cleanData = data.map(a => ({
                  id: a.id,
                  title: a.title,
                  description: a.description,
                  date: a.date,
                  type: a.type,
                  images: a.images || [],
                  link: a.link || '',
                }));
                const res = await fetch(`/api/students/achievements/${encodeURIComponent(user.email)}`,
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ achievementsData: cleanData })
                  }
                );
                if (res.ok) {
                  await refetch();
                } else {
                  // Optionally show error to user
                }
              }}
            />
            <EducationSection 
              educationData={educationData}
              onUpdateEducation={async (data) => {
                if (!user?.email) return;
                // Only send id, type, institution, startYear, endYear, grade, gradeType, highlights
                const cleanData = data.map(e => ({
                  id: e.id,
                  type: e.type,
                  institution: e.institution,
                  startYear: e.startYear,
                  endYear: e.endYear,
                  grade: e.grade,
                  gradeType: e.gradeType,
                  highlights: e.highlights
                }));
                const res = await fetch(`/api/students/education/${encodeURIComponent(user.email)}`,
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ educationData: cleanData })
                  }
                );
                if (res.ok) {
                  await refetch();
                } else {
                  // Optionally show error to user
                }
              }}
            />
            <CertificatesSection 
              certificates={certificates}
              onUpdateCertificates={async (data) => {
                if (!user?.email) return;
                // Only send id, title, imageUrl, type
                const cleanData = data.map(c => ({
                  id: c.id,
                  title: c.title,
                  imageUrl: c.imageUrl,
                  type: c.type
                }));
                const res = await fetch(`/api/students/certificates/${encodeURIComponent(user.email)}`,
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ certificates: cleanData })
                  }
                );
                if (res.ok) {
                  await refetch();
                } else {
                  // Optionally show error to user
                }
              }}
            />
            <ResumeSection 
              resumeData={resumeData}
              onUpdateResume={async (data) => {
                if (!user?.email) return;
                if (data.type === 'file') {
                  // Upload PDF to backend: send File object, not base64
                  const formData = new FormData();
                  formData.append('resume', data.file); // data.file is the File object
                  formData.append('fileName', data.fileName || 'resume.pdf');
                  const res = await fetch(`/api/students/resume/${encodeURIComponent(user.email)}`,
                    {
                      method: 'POST',
                      body: formData
                    }
                  );
                  if (res.ok) {
                    await refetch();
                  } else {
                    // Optionally show error to user
                  }
                } else if (data.type === 'link') {
                  // Save link to backend
                  const res = await fetch(`/api/students/resume/${encodeURIComponent(user.email)}`,
                    {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ type: 'link', content: data.content })
                    }
                  );
                  if (res.ok) {
                    await refetch();
                  } else {
                    // Optionally show error to user
                  }
                } else if (data.type === 'remove') {
                  // Remove resume from backend
                  const res = await fetch(`/api/students/resume/${encodeURIComponent(user.email)}`,
                    {
                      method: 'DELETE'
                    }
                  );
                  if (res.ok) {
                    await refetch();
                  } else {
                    // Optionally show error to user
                  }
                }
              }}
            />
          </div>
          {/* Sidebar - Progress Bar absolutely positioned for lg+ screens */}
          <div className="hidden lg:block">
            <div className="absolute top-0 right-0 w-72 -mr-8">
              <div className="sticky top-8">
                <ProfileProgress 
                  profileData={profileData}
                  resumeUploaded={resumeUploaded}
                  certificatesCount={certificates.length}
                  educationCount={educationData.length}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;