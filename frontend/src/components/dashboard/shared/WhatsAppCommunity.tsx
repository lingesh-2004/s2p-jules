import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { useUser } from "@/context/UserContext";

const WHATSAPP_LINK = "https://chat.whatsapp.com/your-invite-link"; // Replace with your actual group link

const WhatsAppCommunity = () => {
  const { user } = useUser();

  const handleJoin = async () => {
    window.open(WHATSAPP_LINK, "_blank");
    toast({
      title: "WhatsApp Community",
      description: "You are being redirected to join the WhatsApp group.",
    });
    // Optionally log the action in the backend
    if (user) {
      await fetch(
        `/api/whatsapp_community/join-log`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user }),
        }
      );
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-4">
          WhatsApp Community
        </h2>
        <p className="text-gray-600 text-lg">
          Join our WhatsApp community to connect with fellow learners, mentors,
          and industry professionals.
        </p>
      </div>

      {/* Community Guidelines */}
      <div className="bg-gradient-to-r from-s2p-pale to-white p-6 rounded-2xl border border-s2p-lavender/30">
        <h3 className="text-xl font-bold text-s2p-dark-plum mb-4">
          Community Guidelines
        </h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-center space-x-2">
            <span className="text-green-600">✓</span>
            <span>Be respectful and professional in all interactions</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-green-600">✓</span>
            <span>Share knowledge and help fellow community members</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-green-600">✓</span>
            <span>Keep discussions relevant to the group topic</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-red-600">✗</span>
            <span>No spam, promotional content, or inappropriate material</span>
          </li>
        </ul>
      </div>

      {/* Join Community Section */}
      <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
        <div className="mb-6">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            {/* You can replace this emoji with a WhatsApp SVG icon if desired */}
            <span className="text-4xl text-white">💬</span>
          </div>
          <h3 className="text-2xl font-bold text-s2p-dark-plum mb-2">
            S2P WhatsApp Community
          </h3>
          <p className="text-gray-600">
            Connect with 2,500+ members in our active learning community
          </p>
        </div>

        <div className="space-y-4">
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
            onClick={handleJoin}
          >
            Join WhatsApp Community
          </Button>

          <p className="text-sm text-gray-500">
            You will be manually added to the community within 24 hours
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppCommunity;
