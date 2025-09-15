import { Laptop, Microscope, Trophy, Medal } from "lucide-react";
import React from "react";
import { useQuery } from "@tanstack/react-query";
// import { useParams } from "react-router-dom";
import {
  Award,
  GraduationCap,
  FileText,
  School,
  BookOpen,
  Mail,
  Phone,
} from "lucide-react";
// import AdminHeader from "@/components/dashboard/admin/AdminHeader";
// View-only components for mentor profile view

const ViewProfileHeader: React.FC<{ profileData: any }> = ({ profileData }) => (
  <div className="section-card mb-8" style={{ marginTop: "1.75rem" }}>
    {/* Banner */}
    <div className="relative -mx-6 mb-6">
      <div className="h-48 rounded-t-xl bg-gradient-to-r from-s2p-primary to-s2p-lavender"></div>
      {/* Profile Picture */}
      <div className="absolute -bottom-16 left-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-background shadow-strong overflow-hidden border-4 border-background">
            {profileData.profileImage ? (
              <img
                src={profileData.profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full gradient-secondary flex items-center justify-center text-2xl font-bold text-primary">
                {profileData.name?.charAt(0)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    {/* Profile Content */}
    <div className="pt-16">
      <h1 className="text-3xl font-bold text-primary mb-2">
        {profileData.name}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground mb-4">
        <div className="flex items-center gap-2">
          <School className="w-4 h-4 text-primary" />
          <span>{profileData.institution}</span>
        </div>
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          <span>{profileData.course}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-primary" />
          <span>{profileData.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-primary" />
          <span>{profileData.phone}</span>
        </div>
      </div>
      {profileData.areasOfInterest?.length > 0 && (
        <div className="mb-4">
          <h3 className="font-medium text-foreground mb-2">
            Areas of Interest
          </h3>
          <div className="flex flex-wrap gap-2">
            {profileData.areasOfInterest.map((area: string, index: number) => (
              <span key={index} className="tag-style">
                {area}
              </span>
            ))}
          </div>
        </div>
      )}
      {profileData.goals && (
        <div className="mb-4">
          <h3 className="font-medium text-foreground mb-2">Goals</h3>
          <p className="text-muted-foreground">{profileData.goals}</p>
        </div>
      )}
      {profileData.about && (
        <div className="mb-4">
          <h3 className="font-medium text-foreground mb-2">About</h3>
          <p className="text-muted-foreground">{profileData.about}</p>
        </div>
      )}
      {profileData.extracurriculars?.length > 0 && (
        <div>
          <h3 className="font-medium text-foreground mb-3">
            Extracurriculars & Co-curriculars
          </h3>
          <div className="space-y-4">
            {profileData.extracurriculars.map((extra: any) => (
              <div key={extra.id} className="bg-secondary rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-foreground">{extra.title}</h4>
                  <span className="text-sm text-muted-foreground">
                    {extra.year}
                  </span>
                </div>
                <p className="text-sm text-primary font-medium mb-1">
                  {extra.role}
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  {extra.institution}
                </p>
                {extra.description && (
                  <p className="text-sm text-muted-foreground">
                    {extra.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

// Removed invalid arrow function and parameter destructuring for ViewAchievementsSection
function ViewAchievementsSection({
  achievementsData,
}: {
  achievementsData: any[];
}) {
  const [collapsed, setCollapsed] = React.useState(false);
  // Helper functions for type color and icon
  const [previewImg, setPreviewImg] = React.useState<string | null>(null);
  const getTypeColor = (type: string) => {
    switch (type) {
      case "Hackathon":
        return "bg-orange-100 text-orange-700";
      case "Research":
        return "bg-blue-100 text-blue-700";
      case "Scholarship":
        return "bg-green-100 text-green-700";
      case "Award":
        return "bg-purple-100 text-purple-700";
      case "Competition":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Hackathon":
        return <Laptop className="w-5 h-5" />;
      case "Research":
        return <Microscope className="w-5 h-5" />;
      case "Scholarship":
        return <GraduationCap className="w-5 h-5" />;
      case "Award":
        return <Trophy className="w-5 h-5" />;
      case "Competition":
        return <Medal className="w-5 h-5" />;
      default:
        return "⭐";
    }
  };

  return (
    <div className="section-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Award className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">
              Achievements & Projects
            </h2>
            <p className="text-sm text-muted-foreground">
              Showcase your accomplishments
            </p>
          </div>
        </div>
        <button
          className="text-xs px-3 py-1 rounded bg-muted hover:bg-muted/70 border border-border"
          onClick={() => setCollapsed((c) => !c)}
        >
          {collapsed ? "Expand" : "Collapse"}
        </button>
      </div>
      {!collapsed && (
        <div className="space-y-6">
          {achievementsData.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No achievements added yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievementsData
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                )
                .map((achievement, idx) => (
                  <div
                    key={achievement.id || idx}
                    className="bg-card p-6 rounded-lg shadow-soft border border-violet-100 hover:shadow-[0_4px_32px_0_rgba(196,181,253,0.5)] transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg">
                            {getTypeIcon(achievement.type)}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(
                              achievement.type
                            )}`}
                          >
                            {achievement.type}
                          </span>
                          {achievement.link && (
                            <a
                              href={achievement.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary/80"
                            >
                              <svg
                                className="w-4 h-4 inline"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                              >
                                <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                <polyline points="15 3 21 3 21 9" />
                                <line x1="10" y1="14" x2="21" y2="3" />
                              </svg>
                            </a>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {achievement.title}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                          <svg
                            className="w-3 h-3 inline"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                          <span>
                            {achievement.date
                              ? new Date(achievement.date).toLocaleDateString()
                              : ""}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                    {/* Images Preview */}
                    {achievement.images?.length > 0 && (
                      <div className="border-t border-border pt-4">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                          <span className="flex items-center gap-1">
                            <svg
                              className="w-3 h-3 inline"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <rect x="3" y="3" width="18" height="18" rx="2" />
                              <circle cx="8.5" cy="8.5" r="1.5" />
                              <polyline points="21 15 16 10 5 21" />
                            </svg>
                            {achievement.images.length} images
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {achievement.images.map(
                            (img: string, idx: number) => (
                              <img
                                key={idx}
                                src={img}
                                alt="uploaded"
                                className="w-16 h-16 object-cover rounded border cursor-pointer"
                                onClick={() => setPreviewImg(img)}
                              />
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
      {/* Image Preview Modal */}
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
    </div>
  );
}

function ViewEducationSection({ educationData }: { educationData: any[] }) {
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <div className="section-card shadow-md rounded-xl transition-all duration-300 bg-white">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shadow">
            <GraduationCap className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary">Education</h2>
            <p className="text-sm text-muted-foreground">Academic journey</p>
          </div>
        </div>
        <button
          className="text-xs px-3 py-1 rounded bg-muted hover:bg-muted/70 border border-border"
          onClick={() => setCollapsed((c) => !c)}
        >
          {collapsed ? "Expand" : "Collapse"}
        </button>
      </div>
      {!collapsed &&
        (educationData.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No education entries added yet.</p>
          </div>
        ) : (
          <div className="relative">
            {/* Timeline vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
            {educationData
              .sort((a, b) => parseInt(b.startYear) - parseInt(a.startYear))
              .map((edu, idx) => (
                <div key={edu.id || idx} className="relative flex gap-6 pb-8">
                  {/* Timeline node */}
                  <div
                    className="relative z-10 w-12 h-12 rounded-full gradient-secondary flex items-center justify-center shadow-soft"
                    style={{ marginLeft: "0.5rem" }}
                  >
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="bg-secondary p-6 rounded-lg shadow-soft border border-border">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                              {edu.type}
                            </span>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <span>
                                {edu.startYear} - {edu.endYear}
                              </span>
                            </div>
                          </div>
                          <h3 className="text-lg font-semibold text-foreground mb-1">
                            {edu.institution}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                            <span>
                              {edu.gradeType}:{" "}
                              <strong className="text-foreground">
                                {edu.grade}
                              </strong>
                            </span>
                          </div>
                          {edu.highlights && (
                            <p className="text-sm text-muted-foreground">
                              {edu.highlights}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ))}
    </div>
  );
}

function ViewCertificatesSection({ certificates }: { certificates: any[] }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [previewImg, setPreviewImg] = React.useState<string | null>(null);
  return (
    <div className="section-card shadow-md rounded-xl transition-all duration-300 bg-white">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shadow">
            <Award className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary">
              Certificate Gallery
            </h2>
            <p className="text-sm text-muted-foreground">
              Uploaded certificates
            </p>
          </div>
        </div>
        <button
          className="text-xs px-3 py-1 rounded bg-muted hover:bg-muted/70 border border-border"
          onClick={() => setCollapsed((c) => !c)}
        >
          {collapsed ? "Expand" : "Collapse"}
        </button>
      </div>
      {!collapsed && (
        certificates.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No certificates added yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert, idx) => (
              <div key={cert.id || idx} className="relative group">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted border shadow hover:shadow-lg transition-all duration-300">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onError={(e: any) => {
                      e.currentTarget.src = "/placeholder.svg";
                    }}
                    onClick={() => setPreviewImg(cert.imageUrl)}
                  />
                </div>
                <div className="mt-2">
                  <p className="text-sm font-medium text-foreground truncate">
                    {cert.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {cert.type === "upload" ? "Uploaded" : "Linked"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )
      )}
      {/* Image Preview Modal */}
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
    </div>
  );
}
function ViewResumeSection({ resumeData }: { resumeData: any }) {
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <div className="section-card shadow-md rounded-xl transition-all duration-300 bg-white">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center shadow">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary">Resume</h2>
            <p className="text-sm text-muted-foreground">CV or profile links</p>
          </div>
        </div>
        <button
          className="text-xs px-3 py-1 rounded bg-muted hover:bg-muted/70 border border-border"
          onClick={() => setCollapsed((c) => !c)}
        >
          {collapsed ? "Expand" : "Collapse"}
        </button>
      </div>
      {!collapsed && (
        <div className="space-y-2">
          {resumeData.type === "file" && resumeData.content && (
            <div className="p-4 bg-muted/50 rounded-lg border border-border flex items-center justify-between">
              <div>
                <h3 className="font-medium text-foreground">
                  {resumeData.fileName || "Resume.pdf"}
                </h3>
                <p className="text-sm text-muted-foreground">PDF Document</p>
              </div>
              <a
                href={`/api${resumeData.content}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="text-xs px-3 py-1 rounded bg-purple-600 text-white hover:bg-purple-700 flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0A9 9 0 11 3 12a9 9 0 0118 0z" /></svg>
                  View
                </button>
              </a>
            </div>
          )}
          {resumeData.type === "link" && resumeData.content && (
            <div className="p-4 bg-muted/50 rounded-lg border border-border flex items-center justify-between">
              <div>
                <h3 className="font-medium text-foreground">Profile Link</h3>
                <a
                  href={resumeData.content}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  {resumeData.content}
                </a>
              </div>
            </div>
          )}
          {!resumeData.content && (
            <div className="text-center py-8 text-muted-foreground">
              No resume uploaded.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
import "../student/StudentProfile/index.css";

interface StudentProfileViewOnlyProps {
  studentEmail?: string;
  onClose?: () => void;
}

const StudentProfileViewOnly: React.FC<StudentProfileViewOnlyProps> = ({ studentEmail }) => {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery<any, Error>({
    queryKey: ["student-profile", studentEmail],
    queryFn: async () => {
      if (!studentEmail) throw new Error("No student email provided");
      const res = await fetch(`/api/students/by-email/${encodeURIComponent(studentEmail)}`);
      if (!res.ok) throw new Error("Profile not found");
      return res.json();
    },
    enabled: !!studentEmail,
  });

  if (isLoading) {
    return <div className="py-8 text-center text-gray-500">Loading...</div>;
  }
  if (isError || !data) {
    return <div className="py-8 text-center text-gray-500">{error?.message || "Profile not found."}</div>;
  }

  const profileData = {
    name: data.fullName || "",
    institution: data.university || "",
    course: data.field || "",
    email: data.email || "",
    phone: data.phone || "",
    goals: data.goals || "",
    about: data.about || "",
    profileImage: data.profileImage || "",
    areasOfInterest: data.areasOfInterest || [],
    extracurriculars: data.extracurriculars || [],
  };
  const achievementsData = data.achievementsData || [];
  const educationData = data.educationData || [];
  const certificates = data.certificates || [];
  const resumeData = data.resumeData || { type: null, content: "", fileName: "" };

  return (
    <div>
      {/* No header here; parent layout should provide header */}
      <div className="flex justify-center items-start min-h-screen bg-white pt-8">
        <div className="w-full max-w-4xl px-6 pb-12">
          <div className="space-y-10">
            <ViewProfileHeader profileData={profileData} />
            <ViewAchievementsSection achievementsData={achievementsData} />
            <ViewEducationSection educationData={educationData} />
            <ViewCertificatesSection certificates={certificates} />
            <ViewResumeSection resumeData={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileViewOnly;
