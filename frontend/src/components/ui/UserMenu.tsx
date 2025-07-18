import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";

const UserMenu = () => {
  const { user, logout } = useUser();
  const [profileImage, setProfileImage] = useState<string | undefined>();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setProfileImage(data?.profileImage))
      .catch(() => setProfileImage(undefined));
  }, [user?.email]);

  if (!user) return null;

  return (
    <div className="flex items-center space-x-2">
      <button
        className="focus:outline-none ml-2"
        onClick={() => navigate("/student/profile")}
      >
        <Avatar>
          {profileImage ? (
            <AvatarImage src={profileImage} alt={user?.fullName || user?.name || "Profile"} />
          ) : (
            <AvatarFallback className="bg-s2p-dark-plum text-white font-bold w-10 h-10 flex items-center justify-center">
              {user?.fullName?.charAt(0).toUpperCase() || user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "S"}
            </AvatarFallback>
          )}
        </Avatar>
      </button>
      <button
        className="ml-2 px-4 py-2 rounded-md bg-s2p-pale text-s2p-primary font-bold hover:bg-s2p-light transition-colors"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
};

export default UserMenu;
