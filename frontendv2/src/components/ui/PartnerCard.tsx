
import { Button } from "@/components/ui/button";

interface PartnerCardProps {
  name: string;
  organization: string;
  requestMessage: string;
  email?: string;
  date?: string;
  type?: string;
}

const PartnerCard = ({ name, organization, requestMessage, email, date, type }: PartnerCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-s2p-lavender/30">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-s2p-dark-plum">{name}</h3>
          <p className="text-s2p-primary font-medium">{organization}</p>
          {email && <p className="text-gray-600 text-sm">{email}</p>}
        </div>
        {type && (
          <span className="bg-s2p-pale text-s2p-primary px-3 py-1 rounded-full text-sm font-medium">
            {type}
          </span>
        )}
      </div>
      
      <div className="mb-6">
        <p className="text-gray-600 text-sm mb-2">Request Message:</p>
        <p className="text-gray-800 leading-relaxed bg-gray-50 p-4 rounded-xl">
          {requestMessage}
        </p>
      </div>
      
      {date && (
        <p className="text-gray-500 text-sm mb-4">
          Submitted: {date}
        </p>
      )}
      
      <div className="flex space-x-3">
        <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
          Approve
        </Button>
        <Button variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
          Reject
        </Button>
        <Button variant="outline" className="flex-1 border-s2p-primary text-s2p-primary">
          Review
        </Button>
      </div>
    </div>
  );
};

export default PartnerCard;
