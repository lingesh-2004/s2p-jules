import React from "react";
import { Input as UiInput } from "../ui/input";
import { Button as UiButton } from "../ui/button";

interface OtpDialogProps {
  email: string;
  otpValue: string;
  otpError: string;
  otpSuccess: string;
  otpLoading: boolean;
  onOtpChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOtpSubmit: (e: React.FormEvent) => void;
  onResend?: () => void;
  onContinue?: () => void;
}

const OtpDialog: React.FC<OtpDialogProps> = ({
  email,
  otpValue,
  otpError,
  otpSuccess,
  otpLoading,
  onOtpChange,
  onOtpSubmit,
  onResend,
  onContinue,
}) => (
  <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
      <h3 className="text-xl font-semibold mb-4 text-center">Verify Your Email</h3>
      <p className="mb-4 text-gray-600 text-center">
        Please enter the OTP sent to <span className="font-medium">{email}</span> to complete your registration.
      </p>
      {otpSuccess === "verified" ? (
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="text-green-700 text-center text-base font-semibold">
            Successfully verified! You may now login to your account.
          </div>
          <UiButton
            className="bg-s2p-primary hover:bg-s2p-medium text-white py-2 px-6 rounded-xl text-base font-semibold"
            onClick={onContinue}
            type="button"
          >
            Continue
          </UiButton>
        </div>
      ) : (
        <>
          {otpSuccess && otpSuccess.toLowerCase().includes("otp has been sent") && (
            <div className="text-green-600 text-center mb-2">{otpSuccess}</div>
          )}
          <form onSubmit={onOtpSubmit} className="space-y-4">
            <UiInput
              placeholder="Enter OTP"
              value={otpValue}
              onChange={onOtpChange}
              maxLength={6}
              inputMode="numeric"
              className="text-center tracking-widest text-lg"
              required
            />
            {otpError && <div className="text-red-600 text-center">{otpError}</div>}
            <UiButton
              type="submit"
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-3 rounded-xl text-lg font-semibold"
              disabled={otpLoading}
            >
              {otpLoading ? "Verifying..." : "Verify OTP"}
            </UiButton>
          </form>
          <div className="mt-4 text-center text-sm text-gray-500">
            Didn't receive the OTP? Check your spam folder or {onResend ? (
              <span className="underline cursor-pointer" onClick={onResend}>resend</span>
            ) : (
              <span className="underline cursor-not-allowed">resend</span>
            )}.
          </div>
        </>
      )}
    </div>
  </div>
);

export default OtpDialog;
