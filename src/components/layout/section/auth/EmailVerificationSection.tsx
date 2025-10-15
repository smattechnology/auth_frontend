import React, { useEffect, useState, useCallback } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, RotateCcw } from "lucide-react";
import { AuthSection } from "@/types";
import { OtpInput } from "@/components/OtpInput";
import { useAuth } from "@/context/AuthProvider";
import { getDeviceHeaders } from "@/lib/device";
import api from "@/lib/api";

interface EmailVerificationSectionProps {
  onNavigate: (section: AuthSection) => void;
  params: URLSearchParams;
}

const EmailVerificationSection: React.FC<EmailVerificationSectionProps> = ({
  onNavigate,
  params,
}) => {
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isResending, setIsResending] = useState<boolean>(false);
  const [error, setError] = useState<{
    otp?: string;
    default?: string;
  }>({});
  const [otp, setOTP] = useState<string>("");
  const [isOtpComplete, setIsOtpComplete] = useState<boolean>(false);
  const { user } = useAuth();

  // Auto-submit when OTP is complete
  useEffect(() => {
    if (isOtpComplete && otp.length === 6) {
      handleSubmit();
    }
  }, [isOtpComplete, otp]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;

    const timer = setTimeout(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;

    setIsResending(true);
    setError({});

    try {
      const headers = await getDeviceHeaders();

      const response = await api.get(
        `/request-email-verification?request_email=${user?.email?.address}`,
        {
          headers: { ...headers },
        }
      );
      if (response.status === 200) {
        setResendCooldown(30); // Reset to 30 seconds
        console.log(response);
      }
    } catch (err) {
      setError({ default: "Failed to resend OTP. Please try again." });
    } finally {
      setIsResending(false);
    }
  };

  const handleOtpComplete = useCallback((completedOtp: string) => {
    setOTP(completedOtp);
    setIsOtpComplete(true);
  }, []);

  const handleSubmit = async (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();

    if (otp.length !== 6) {
      setError({ otp: "Please enter a complete 6-digit code" });
      return;
    }

    setIsLoading(true);
    setError({});

    try {
      // Call OTP verification API
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulated API call

      // On success - navigate to next section or show success
      console.log("OTP verified successfully:", otp);
      // onNavigate('success'); // Uncomment when you have success navigation
    } catch (err) {
      setError({
        default: "Invalid or expired verification code. Please try again.",
      });
      setOTP("");
      setIsOtpComplete(false);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (seconds: number): string => {
    return `${seconds}s`;
  };

  return (
    <Card className="w-full max-w-sm shadow-lg rounded-2xl">
      <CardHeader className="space-y-3">
        <CardTitle className="text-2xl text-center font-semibold">
          Verify Email
        </CardTitle>
        <CardDescription className="text-center text-sm">
          Enter the 6-digit code sent to{" "}
          <span className="font-medium text-foreground">
            {user?.email?.address}
          </span>
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit} className="space-y-4">
        <CardContent className="space-y-4">
          {error.default && (
            <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg text-center">
              {error.default}
            </div>
          )}

          <div className="space-y-3">
            <OtpInput
              digit={6}
              error={!!error.otp}
              onComplete={handleOtpComplete}
            />
            {error.otp && (
              <p className="text-red-500 text-sm text-center">{error.otp}</p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col items-center gap-3">
          <Button
            type="submit"
            disabled={isLoading || otp.length !== 6}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify Email"
            )}
          </Button>

          <div className="text-center space-y-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleResendOtp}
              disabled={resendCooldown > 0 || isResending}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {isResending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RotateCcw className="w-4 h-4 mr-2" />
              )}
              {resendCooldown > 0
                ? `Resend code in ${formatTime(resendCooldown)}`
                : "Resend verification code"}
            </Button>
          </div>

          <div className="text-center space-y-1">
            <Button
              type="button"
              variant="link"
              size="sm"
              // onClick={() => onNavigate("signin")}
              className="text-xs h-auto p-0"
            >
              Back to sign in
            </Button>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
};

export default EmailVerificationSection;
