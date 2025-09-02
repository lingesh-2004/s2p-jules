import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ForgotPassword = ({ onBack }: { onBack?: () => void }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    try {
      const res = await fetch("/api/auth/request-password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSuccess("If your email exists, you'll receive a password reset link.");
        setEmail("");
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-s2p-dark-plum">Forgot Password</h2>
      <p className="mb-6 text-gray-600">Enter your registered email address and we'll send you a link to reset your password.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="rounded-xl"
        />
        <Button type="submit" className="w-full" disabled={loading || !email}>
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
        {success && <div className="text-green-600 text-center mt-2">{success}</div>}
        {error && <div className="text-red-600 text-center mt-2">{error}</div>}
      </form>
      {onBack && (
        <button
          type="button"
          className="mt-4 text-s2p-primary underline text-sm"
          onClick={onBack}
        >
          Back to Login
        </button>
      )}
    </div>
  );
};

export default ForgotPassword;
