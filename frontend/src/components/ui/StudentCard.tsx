
import { Button } from "@/components/ui/button";

interface StudentCardProps {
  name: string;
  email: string;
  course: string;
  image: string;
  university?: string;
  year?: string;
  skills?: string[];
}

const StudentCard = ({ name, email, course, image, university, year, skills }: StudentCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover-lift">
      <div className="flex items-center mb-4">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover mr-4 shadow-lg"
        />
        <div className="flex-1">
          <h3 className="font-bold text-s2p-dark-plum text-lg text-safe">{name}</h3>
          <p className="text-s2p-primary font-medium text-sm text-safe">{course}</p>
          {university && (
            <p className="text-gray-600 text-xs text-safe">{university}</p>
          )}
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between">
          <span className="text-gray-600 text-sm">Email:</span>
          <span className="text-gray-800 font-medium text-sm text-safe">{email}</span>
        </div>
        {year && (
          <div className="flex justify-between">
            <span className="text-gray-600 text-sm">Year:</span>
            <span className="text-gray-800 font-medium text-sm">{year}</span>
          </div>
        )}
      </div>
      
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <p className="text-gray-600 text-sm mb-2">Skills:</p>
          <div className="flex flex-wrap gap-1">
            {skills.slice(0, 3).map((skill, index) => (
              <span key={index} className="bg-s2p-pale text-s2p-primary px-2 py-1 rounded-full text-xs text-safe">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div className="flex space-x-2">
        <Button size="sm" className="flex-1 bg-s2p-primary hover:bg-s2p-medium">
          Connect
        </Button>
        <Button size="sm" variant="outline" className="flex-1 border-s2p-primary text-s2p-primary">
          View Profile
        </Button>
      </div>
    </div>
  );
};

export default StudentCard;
