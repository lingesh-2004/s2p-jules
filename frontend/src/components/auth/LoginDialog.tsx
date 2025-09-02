import { useState } from "react";
import ForgotPassword from "./ForgotPassword";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/UserContext";

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenJoinUs?: () => void;
}

const LoginDialog = ({
  open,
  onOpenChange,
  onOpenJoinUs,
}: LoginDialogProps) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const { user, setUser, logout } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      if (data.user.status !== "active") {
        setError("Account is not active.");
        return;
      }
      setUser(data.user);
      onOpenChange(false);
      if (data.user.role === "student") {
        navigate("/student");
      } else if (data.user.role === "mentor") {
        navigate("/mentor");
      } else if (data.user.role === "admin") {
        navigate("/admin");
      }
    } catch (err) {
      setError("Network error. Please try again later.");
    }
  };

  const handleLogout = () => {
    logout();
    setFormData({ email: "", password: "" });
    navigate("/");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignUpClick = () => {
    onOpenChange(false);
    navigate("/JoinUs");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        {showForgot ? (
          <ForgotPassword onBack={() => setShowForgot(false)} />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-s2p-dark-plum">
                Welcome Back
              </DialogTitle>
              <DialogDescription>
                Sign in to your S2P account to access your dashboard
              </DialogDescription>
            </DialogHeader>
            {/* Avatar display */}
            {user?.profileImage && (
              <div className="flex justify-center mb-4">
                <img
                  src={user.profileImage}
                  alt="Profile Avatar"
                  className="w-20 h-20 rounded-full object-cover border-2 border-s2p-primary shadow"
                />
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              {error && <div className="text-red-600 font-medium">{error}</div>}
              <div className="flex flex-col space-y-2">
                <Button
                  type="submit"
                  className="w-full bg-s2p-primary hover:bg-s2p-medium"
                >
                  Sign In
                </Button>
                <Button
                  type="button"
                  {...{ variant: "ghost" }}
                  className="w-full text-s2p-primary hover:bg-s2p-pale"
                  onClick={() => setShowForgot(true)}
                >
                  Forgot Password?
                </Button>
              </div>
              <div className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <button
                  type="button"
                  className="text-s2p-primary hover:underline"
                  onClick={handleSignUpClick}
                >
                  Sign up here
                </button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default LoginDialog;
