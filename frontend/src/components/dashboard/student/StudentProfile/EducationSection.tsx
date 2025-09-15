import React, { useState } from 'react';
import { GraduationCap, Plus, Edit, Trash2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Education } from '@/types/profile';

interface EducationSectionProps {
  educationData: Education[];
  onUpdateEducation: (data: Education[]) => void;
}

const EducationSection: React.FC<EducationSectionProps> = ({ educationData, onUpdateEducation }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Education>>({
    type: 'Degree',
    gradeType: 'CGPA'
  });

  const handleSave = () => {
    if (editingId) {
      // Edit existing
      const updated = educationData.map(edu => 
        edu.id === editingId ? { ...edu, ...formData } as Education : edu
      );
      onUpdateEducation(updated);
      setEditingId(null);
      setIsAdding(false);
    } else {
      // Add new
      const newEducation: Education = {
        id: Date.now().toString(),
        type: formData.type || 'Degree',
        institution: formData.institution || '',
        startYear: formData.startYear || '',
        endYear: formData.endYear || '',
        grade: formData.grade || '',
        gradeType: formData.gradeType || 'CGPA',
        highlights: formData.highlights
      };
      onUpdateEducation([...educationData, newEducation]);
      setIsAdding(false);
    }
    setFormData({ type: 'Degree', gradeType: 'CGPA' });
  };

  const handleEdit = (education: Education) => {
    setFormData(education);
    setEditingId(education.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    onUpdateEducation(educationData.filter(edu => edu.id !== id));
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ type: 'Degree', gradeType: 'CGPA' });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Schooling': return 'bg-blue-100 text-blue-700';
      case 'Degree': return 'bg-purple-100 text-purple-700';
      case 'Certification': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="section-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Education</h2>
            <p className="text-sm text-muted-foreground">Your academic journey</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAdding(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Education
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? 'Expand' : 'Collapse'}
          </Button>
        </div>
      </div>

      {!isCollapsed && (
        <div className="space-y-6">
          {/* Add/Edit Form */}
          {isAdding && (
            <div className="p-6 bg-muted/50 rounded-lg border border-border">
              <h3 className="font-medium text-foreground mb-4">
                {editingId ? 'Edit Education' : 'Add Education'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Education['type'] })}
                    className="profile-input"
                  >
                    <option value="Schooling">Schooling</option>
                    <option value="Degree">Degree</option>
                    <option value="Certification">Certification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Institution</label>
                  <Input
                    value={formData.institution || ''}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="Institution name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Start Year</label>
                  <Input
                    value={formData.startYear || ''}
                    onChange={(e) => setFormData({ ...formData, startYear: e.target.value })}
                    placeholder="2020"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">End Year</label>
                  <Input
                    value={formData.endYear || ''}
                    onChange={(e) => setFormData({ ...formData, endYear: e.target.value })}
                    placeholder="2024"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Grade Type</label>
                  <select
                    value={formData.gradeType}
                    onChange={(e) => setFormData({ ...formData, gradeType: e.target.value as Education['gradeType'] })}
                    className="profile-input"
                  >
                    <option value="CGPA">CGPA</option>
                    <option value="Percentage">Percentage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    {formData.gradeType === 'CGPA' ? 'CGPA' : 'Percentage'}
                  </label>
                  <Input
                    value={formData.grade || ''}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    placeholder={formData.gradeType === 'CGPA' ? '8.5' : '85%'}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1">Course Highlights (Optional)</label>
                  <Input
                    value={formData.highlights || ''}
                    onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                    placeholder="Key subjects, achievements, or relevant coursework"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={handleSave}>
                  {editingId ? 'Update' : 'Add'} Education
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Education Timeline */}
          <div className="space-y-4">
            {educationData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No education entries yet. Add your first one!</p>
              </div>
            ) : (
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-border"></div>
                
                {educationData
                  .sort((a, b) => parseInt(b.startYear) - parseInt(a.startYear))
                  .map((education, index) => (
                    <div key={education.id} className="relative flex gap-6 pb-8">
                      {/* Timeline node */}
                      <div className="relative z-10 w-12 h-12 rounded-full gradient-secondary flex items-center justify-center shadow-soft">
                        <GraduationCap className="w-5 h-5 text-primary" />
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="bg-card p-6 rounded-lg shadow-soft border border-border">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(education.type)} text-safe`}>
                                  {education.type}
                                </span>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                  <Calendar className="w-3 h-3" />
                                  <span>{education.startYear} - {education.endYear}</span>
                                </div>
                              </div>
                              <h3 className="text-lg font-semibold text-foreground mb-1 text-safe">
                                {education.institution}
                              </h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                <span className="text-safe">
                                  {education.gradeType}: <strong className="text-foreground">{education.grade}</strong>
                                </span>
                              </div>
                              {education.highlights && (
                                <p className="text-sm text-muted-foreground text-safe">
                                  {education.highlights}
                                </p>
                              )}
                            </div>
                            <div className="flex gap-1 ml-4">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEdit(education)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(education.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EducationSection;