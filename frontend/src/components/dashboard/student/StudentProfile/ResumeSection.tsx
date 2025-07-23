import React, { useState } from 'react';
import { FileText, Upload, Link, Download, Eye, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ResumeSectionProps {
  resumeData: {
    type: 'file' | 'link' | null;
    content: string;
    fileName?: string;
  };
  onUpdateResume: (data: any) => void;
}

const ResumeSection: React.FC<ResumeSectionProps> = ({ resumeData, onUpdateResume }) => {
  // Ensure resumeData is always an object to avoid null errors
  const safeResumeData = resumeData || { type: null, content: '', fileName: '' };
  const [uploadType, setUploadType] = useState<'file' | 'link'>('file');
  const [linkInput, setLinkInput] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        // Try to upload to backend
        onUpdateResume({
          type: 'file',
          content: result,
          fileName: file.name
        });
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please upload a valid PDF file.');
    }
  };

  const handleLinkSubmit = () => {
    if (linkInput.trim()) {
      onUpdateResume({
        type: 'link',
        content: linkInput.trim(),
        fileName: undefined
      });
      setLinkInput('');
    }
  };

  const getLinkIcon = (url: string) => {
    if (url.includes('github.com')) return <Github className="w-4 h-4" />;
    if (url.includes('linkedin.com')) return <Linkedin className="w-4 h-4" />;
    return <Link className="w-4 h-4" />;
  };

  const getLinkLabel = (url: string) => {
    if (url.includes('github.com')) return 'GitHub Profile';
    if (url.includes('linkedin.com')) return 'LinkedIn Profile';
    return 'Resume Link';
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
            <p className="text-sm text-muted-foreground">Upload your CV or add profile links</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? 'Expand' : 'Collapse'}
        </Button>
      </div>

      {!isCollapsed && (
        <div className="space-y-6">
          {/* Current Resume Display */}
          {safeResumeData.type && (
            <div className="p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {safeResumeData.type === 'file' ? (
                    <FileText className="w-8 h-8 text-primary" />
                  ) : (
                    getLinkIcon(safeResumeData.content)
                  )}
                  <div>
                    <h3 className="font-medium text-foreground">
                      {resumeData.type === 'file' 
                        ? resumeData.fileName || 'Resume.pdf'
                        : getLinkLabel(resumeData.content)
                      }
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {resumeData.type === 'file' ? 'PDF Document' : resumeData.content}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  {resumeData.type === 'file' && (
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Upload Options */}
          <div className="space-y-4">
            <div className="flex gap-2 border-b border-border">
              <button
                onClick={() => setUploadType('file')}
                className={`pb-2 px-1 border-b-2 transition-colors ${
                  uploadType === 'file' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Upload PDF
              </button>
              <button
                onClick={() => setUploadType('link')}
                className={`pb-2 px-1 border-b-2 transition-colors ${
                  uploadType === 'link' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Add Link
              </button>
            </div>

            {uploadType === 'file' ? (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Upload Resume</h3>
                  <p className="text-muted-foreground mb-4">
                    Drag and drop your PDF file here, or click to browse
                  </p>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="resume-upload"
                  />
                  <Button asChild>
                    <label htmlFor="resume-upload" className="cursor-pointer">
                      Choose File
                    </label>
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    PDF files only, max 10MB
                  </p>
                </div>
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
                    <Button onClick={handleLinkSubmit}>
                      Add Link
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-muted/30 rounded-lg border border-dashed border-border">
                    <Github className="w-6 h-6 text-foreground mb-2" />
                    <h4 className="font-medium text-foreground">GitHub Profile</h4>
                    <p className="text-sm text-muted-foreground">
                      Showcase your coding projects and contributions
                    </p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg border border-dashed border-border">
                    <Linkedin className="w-6 h-6 text-foreground mb-2" />
                    <h4 className="font-medium text-foreground">LinkedIn Profile</h4>
                    <p className="text-sm text-muted-foreground">
                      Professional network and experience
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeSection;