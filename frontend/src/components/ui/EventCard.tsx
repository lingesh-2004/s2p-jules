import { Calendar } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EventCardProps {
  title: string;
  date: string;
  type: string;
  description: string;
}

const EventCard = ({ title, date, type, description }: EventCardProps) => {
  return (
    <div className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift animate-fade-in border border-s2p-lavender/30">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-bold text-s2p-dark-plum text-xl mb-2 text-safe">{title}</h3>
        <span className="bg-s2p-primary text-white px-3 py-1 rounded-full text-sm font-medium">
          {type}
        </span>
      </div>

      <p className="text-s2p-primary font-medium mb-3 flex items-center">
        <Calendar className="w-4 h-4 mr-1" /> {date}
      </p>

      <p className="text-gray-700 mb-6 leading-relaxed text-safe">{description}</p>

      <Button className="w-full bg-s2p-primary hover:bg-s2p-medium text-white">
        Register Now
      </Button>
    </div>
  );
};

export default EventCard;
