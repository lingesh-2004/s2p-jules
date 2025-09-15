
import { Button } from "@/components/ui/button";

interface MyProfileCardProps {
  name: string;
  email: string;
  role: string;
  profileImage: string;
  bio?: string;
  location?: string;
  phone?: string;
  joinDate?: string;
}

const MyProfileCard = ({ name, email, role, profileImage, bio, location, phone, joinDate }: MyProfileCardProps) => {
  return (
    <div className="bg-gradient-to-br from-s2p-pale to-white p-8 rounded-2xl shadow-lg border border-s2p-lavender/30">
      <div className="flex items-center mb-6">
        <img
          src={profileImage}
          alt={name}
          className="w-24 h-24 rounded-full object-cover mr-6 shadow-lg"
        />
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-s2p-dark-plum mb-2">{name}</h2>
          <p className="text-s2p-primary font-medium text-lg mb-1">{role}</p>
          <p className="text-gray-600">{email}</p>
        </div>
      </div>
      
      {bio && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-s2p-dark-plum mb-2">About</h3>
          <p className="text-gray-700 leading-relaxed text-safe">{bio}</p>
        </div>
      )}
      
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {location && (
          <div>
            <span className="text-gray-600 text-sm">Location:</span>
            <div className="font-medium">{location}</div>
          </div>
        )}
        {phone && (
          <div>
            <span className="text-gray-600 text-sm">Phone:</span>
            <div className="font-medium">{phone}</div>
          </div>
        )}
        {joinDate && (
          <div>
            <span className="text-gray-600 text-sm">Member Since:</span>
            <div className="font-medium">{joinDate}</div>
          </div>
        )}
      </div>
      
      <div className="flex space-x-3">
        <Button className="flex-1 bg-s2p-primary hover:bg-s2p-medium text-white">
          Edit Profile
        </Button>
        <Button variant="outline" className="flex-1 border-s2p-primary text-s2p-primary hover:bg-s2p-pale">
          Change Password
        </Button>
      </div>
    </div>
  );
};

export default MyProfileCard;
