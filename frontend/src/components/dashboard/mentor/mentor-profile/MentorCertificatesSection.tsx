import React, { useState, useRef } from "react";
import { Award, Upload, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Certificate } from "@/types/mentor";

interface MentorCertificatesSectionProps {
  certificates: Certificate[];
  onUpdateCertificates: (certificates: Certificate[]) => void;
  viewOnly?: boolean;
}

const MentorCertificatesSection: React.FC<MentorCertificatesSectionProps> = ({
  certificates,
  onUpdateCertificates,
  viewOnly = false,
}) => {
  const [newCertTitle, setNewCertTitle] = useState("");
  const [pendingImage, setPendingImage] = useState<string | null>(null);

  // State for modal popup
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const addCertificateImage = () => {
    if (pendingImage && newCertTitle.trim()) {
      const newCert: Certificate = {
        id: Date.now().toString(),
        title: newCertTitle.trim(),
        issuer: "Mentor",
        issueDate: new Date().toISOString().split("T")[0],
        imageUrl: pendingImage,
        type: "upload",
      };
      onUpdateCertificates([...certificates, newCert]);
      setPendingImage(null);
      setNewCertTitle("");
    }
  };

  const removeCertificate = (id: string) => {
    onUpdateCertificates(certificates.filter((cert) => cert.id !== id));
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPendingImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          Mentor Certificate Gallery
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add Certificate Controls */}
        <div className="space-y-4">
          {pendingImage ? (
            <div className="flex flex-col items-center gap-4">
              <img
                src={pendingImage}
                alt="Preview"
                className="w-40 h-32 object-contain rounded border"
              />
              <input
                value={newCertTitle}
                onChange={(e) => setNewCertTitle(e.target.value)}
                className="profile-input mb-2"
                placeholder="Certificate title (required)"
              />
              <div className="flex gap-2">
                <Button
                  onClick={addCertificateImage}
                  disabled={!newCertTitle.trim()}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Certificate
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setPendingImage(null);
                    setNewCertTitle("");
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                ref={fileInputRef}
              />
              <Button
                variant="outline"
                className="gap-2"
                type="button"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4" />
                Upload Certificate Image
              </Button>
            </div>
          )}
        </div>

        {/* Certificates Grid */}
        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="relative group">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted border">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105 cursor-pointer"
                    onClick={() => setSelectedCert(cert)}
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg";
                    }}
                  />
                </div>
                <Button
                  onClick={() => removeCertificate(cert.id)}
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </Button>
                <div className="mt-2">
                  <p className="text-sm font-medium text-foreground truncate text-safe">
                    {cert.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {cert.type === "upload" ? "Uploaded" : "Linked"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Award className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No certificates added yet</p>
            <p className="text-sm">
              Upload images or paste links to your certificates
            </p>
          </div>
        )}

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
                <X className="w-6 h-6" />
              </button>
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                className="w-full h-64 object-contain rounded mb-4 border"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.svg";
                }}
              />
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
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MentorCertificatesSection;
