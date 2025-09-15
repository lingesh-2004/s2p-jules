import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";

interface MentorCardProps {
  name: string;
  title: string;
  bio: string;
  image: string;
  company?: string;
  rating?: number;
  students?: number;
}

const MentorCard = ({
  name,
  title,
  bio,
  image,
  company,
  rating,
  students,
}: MentorCardProps) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl hover-lift animate-fade-in min-h-[320px] flex flex-col">
      <div className="flex items-center mb-4">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover mr-4 shadow-lg"
        />
        <div className="flex-1">
          <h3 className="font-bold text-s2p-dark-plum text-lg text-safe">{name}</h3>
          <p className="text-s2p-primary font-medium text-sm text-safe">{title}</p>
          {company && <p className="text-gray-600 text-xs text-safe">{company}</p>}
        </div>
      </div>

      <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-1 text-safe">{bio}</p>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        {rating && (
          <div className="flex items-center text-s2p-primary">
            <span className="text-sm mr-1 flex items-center">
              <Star className="w-4 h-4 mr-1" fill="currentColor" />
              {rating}
            </span>
          </div>
        )}
        {students && (
          <div className="text-xs text-gray-500">
            {students} students mentored
          </div>
        )}
      </div>

      <div className="flex space-x-2 mt-4">
        <Button size="sm" className="flex-1 bg-s2p-primary hover:bg-s2p-medium">
          Connect
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="flex-1 border-s2p-primary text-s2p-primary"
        >
          View Profile
        </Button>
      </div>
    </div>
  );
};

export default MentorCard;
