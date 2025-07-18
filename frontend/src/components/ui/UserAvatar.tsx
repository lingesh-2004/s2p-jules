import React from "react";

interface UserAvatarProps {
  name: string;
  size?: string; // e.g., 'w-12 h-12'
  profileImage?: string;
}

const UserAvatar: React.FC<UserAvatarProps> = ({
  name,
  size = "w-12 h-12",
  profileImage,
}) => {
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || "?";
  return (
    <div
      className={`bg-purple-700 rounded-full flex items-center justify-center overflow-hidden ${size} shadow`}
    >
      {profileImage ? (
        <img
          src={profileImage}
          alt={name}
          className="object-cover w-full h-full"
        />
      ) : (
        <span className="font-bold text-white text-lg select-none">
          {initial}
        </span>
      )}
    </div>
  );
};

export default UserAvatar;
