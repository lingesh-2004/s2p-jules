import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import React, { useState } from "react";
import {
  FileText,
  Upload,
  Link,
  Download,
  Eye,
  Github,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ResumeSectionProps {
  resumeData: {
    type: "file" | "link" | null;
    content: string;
    fileName?: string;
  };
  onUpdateResume: (data: any) => void;
}

const ResumeSection: React.FC<ResumeSectionProps> = ({
  resumeData,
  onUpdateResume,
}) => {
  // Local state for links
  const [uploadType, setUploadType] = useState<"file" | "link">("file");
  const [linkInput, setLinkInput] = useState("");
  const [isCollapsed, setIsCollapsed] = useState(false);
  // Store links as an object: { github: string, linkedin: string }
  const [links, setLinks] = useState<{ github: string; linkedin: string }>({
    github: "",
    linkedin: "",
  });

  // On mount or resumeData change, extract links if present
  React.useEffect(() => {
    if (resumeData && resumeData.type === "link" && resumeData.content) {
      if (resumeData.content.includes("github.com")) {
        setLinks((prev) => ({ ...prev, github: resumeData.content }));
      } else if (resumeData.content.includes("linkedin.com")) {
        setLinks((prev) => ({ ...prev, linkedin: resumeData.content }));
      }
    }
  }, [resumeData]);

  // Remove resume from backend and frontend
  const handleRemoveResume = async () => {
    try {
      await onUpdateResume({ type: "remove" });
    } catch (err) {
      const { showAlert } = useGlobalAlert();
      showAlert("Failed to remove resume.");
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      onUpdateResume({ type: "file", file: file, fileName: file.name });
    } else {
      const { showAlert } = useGlobalAlert();
      showAlert("Please upload a valid PDF file.");
    }
  };

  // Only allow one github and one linkedin link
  const handleLinkSubmit = () => {
    const val = linkInput.trim();
    if (!val) return;
    if (val.includes("github.com")) {
      setLinks((prev) => ({ ...prev, github: val }));
      onUpdateResume({ type: "link", content: val, linkType: "github" });
    } else if (val.includes("linkedin.com")) {
      setLinks((prev) => ({ ...prev, linkedin: val }));
      onUpdateResume({ type: "link", content: val, linkType: "linkedin" });
    } else {
      const { showAlert } = useGlobalAlert();
      showAlert("Only GitHub or LinkedIn links are allowed.");
      return;
    }
    setLinkInput("");
  };

  return (
    <div className="section-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Resume</h2>
            <p className="text-sm text-muted-foreground">
              Upload your CV or add profile links
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? "Expand" : "Collapse"}
        </Button>
      </div>

      {!isCollapsed && (
        <div className="space-y-6">
          {/* Current Resume and Links Display */}
          <div className="space-y-2">
            {/* Resume PDF */}
            {resumeData.type === "file" && resumeData.content && (
              <div className="p-4 bg-muted/50 rounded-lg border border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="font-medium text-foreground">
                      {resumeData.fileName || "Resume.pdf"}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      PDF Document
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={
                      resumeData.content.startsWith("/")
                        ? `${window.location.origin}${resumeData.content}`
                        : resumeData.content
                    }
                    download={resumeData.fileName || "resume.pdf"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </a>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRemoveResume}
                    aria-label="Remove Resume"
                  >
                    <span className="sr-only">Remove Resume</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            )}
            {/* GitHub Link */}
            {links.github && (
              <div className="p-4 bg-muted/50 rounded-lg border border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Github className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="font-medium text-foreground">
                      GitHub Profile
                    </h3>
                    <a
                      href={links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 underline"
                    >
                      {links.github}
                    </a>
                  </div>
                </div>
                {/* Optionally add remove/edit button for GitHub link */}
              </div>
            )}
            {/* LinkedIn Link */}
            {links.linkedin && (
              <div className="p-4 bg-muted/50 rounded-lg border border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Linkedin className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="font-medium text-foreground">
                      LinkedIn Profile
                    </h3>
                    <a
                      href={links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 underline"
                    >
                      {links.linkedin}
                    </a>
                  </div>
                </div>
                {/* Optionally add remove/edit button for LinkedIn link */}
              </div>
            )}
          </div>

          {/* Upload Options */}
          <div className="space-y-4">
            <div className="flex gap-2 border-b border-border">
              <button
                onClick={() => setUploadType("file")}
                className={`pb-2 px-1 border-b-2 transition-colors ${
                  uploadType === "file"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Upload PDF
              </button>
              <button
                onClick={() => setUploadType("link")}
                className={`pb-2 px-1 border-b-2 transition-colors ${
                  uploadType === "link"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Add Link
              </button>
            </div>

            {uploadType === "file" ? (
              <div className="space-y-4">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="resume-upload"
                />
                <Button asChild>
                  <label htmlFor="resume-upload" className="cursor-pointer">
                    <Upload className="w-5 h-5 mr-2" /> Upload Resume
                  </label>
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  PDF files only, max 10MB
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Profile Link (GitHub, LinkedIn, etc.)
                  </label>
                  <div className="flex gap-2">
                    <Input
                      value={linkInput}
                      onChange={(e) => setLinkInput(e.target.value)}
                      placeholder="https://github.com/username or https://linkedin.com/in/username"
                      className="flex-1"
                    />
                    <Button onClick={handleLinkSubmit}>Add Link</Button>
                  </div>
                </div>
                {/* Drag-and-drop cards removed as requested. Only Add Link input and button remain. */}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeSection;
