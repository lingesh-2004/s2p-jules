import './index.css';
import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '@/context/UserContext';
import ProfileHeader from './ProfileHeader.tsx';
import ProfileProgress from './ProfileProgress';
import ResumeSection from './ResumeSection';
import EducationSection from './EducationSection';
import AchievementsSection from './AchievementsSection';
import CertificatesSection from './CertificatesSection';
import { Education, Achievement, ProfileData, ResumeData, Certificate } from '@/types/profile';

const StudentProfile: React.FC = () => {
  const { user } = useContext(UserContext);
  const [profileData, setProfileData] = useState<ProfileData>({
    name: '',
    institution: '',
    course: '',
    email: '',
    phone: '',
    goals: '',
    about: '',
    profileImage: '',
    areasOfInterest: [],
    extracurriculars: [],
  });

  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setProfileData((prev) => ({
          ...prev,
          name: data.fullName || '',
          email: data.email || '',
          phone: data.phone || '',
          institution: data.university || '',
          course: data.field || '',
          goals: data.goals || '',
          profileImage: data.profileImage || '',
          about: data.about || '',
          areasOfInterest: data.areasOfInterest || [],
          extracurriculars: data.extracurriculars || [],
        }));
      });
  }, [user]);

  const [resumeData, setResumeData] = useState<ResumeData>({
    type: null,
    content: '',
    fileName: ''
  });

  const [educationData, setEducationData] = useState<Education[]>([
    {
      id: '1',
      type: 'Degree',
      institution: 'MIT - Massachusetts Institute of Technology',
      startYear: '2021',
      endYear: '2025',
      grade: '3.8',
      gradeType: 'CGPA',
      highlights: 'Dean\'s List, Focus on AI/ML coursework'
    },
    {
      id: '2',
      type: 'Schooling',
      institution: 'Lincoln High School',
      startYear: '2017',
      endYear: '2021',
      grade: '95',
      gradeType: 'Percentage',
      highlights: 'Valedictorian, Science Olympiad Team Captain'
    }
  ]);

  const [achievementsData, setAchievementsData] = useState<Achievement[]>([]);

  // Fetch achievementsData from backend on mount
  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setAchievementsData(data.achievementsData || []);
      });
  }, [user]);

  const [certificates, setCertificates] = useState<Certificate[]>([]);

  // Fetch certificates from backend on mount
  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setCertificates(data.certificates || []);
      });
  }, [user]);
  
  const resumeUploaded = resumeData.type !== null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <ProfileHeader 
              profileData={profileData}
              onUpdateProfile={setProfileData}
            />
            
            <ResumeSection 
              resumeData={resumeData}
              onUpdateResume={setResumeData}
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
                  // Re-fetch from backend to ensure state matches DB
                  const refreshed = await fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`);
                  if (refreshed.ok) {
                    const backendData = await refreshed.json();
                    setAchievementsData(backendData.achievementsData || []);
                  }
                } else {
                  // Optionally show error to user
                }
              }}
            />
            
            <EducationSection 
              educationData={educationData}
              onUpdateEducation={setEducationData}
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
                  // Re-fetch from backend to ensure state matches DB
                  const refreshed = await fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`);
                  if (refreshed.ok) {
                    const backendData = await refreshed.json();
                    setCertificates(backendData.certificates || []);
                  }
                } else {
                  // Optionally show error to user
                }
              }}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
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
  );
};

export default StudentProfile;