"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MailCheck } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AuthSection } from "@/types";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthProvider";
import api from "@/lib/api";
import { getDeviceHeaders } from "@/lib/device";

interface SuccessSectionProps {
  onNavigate: (section: AuthSection) => void;
  params: URLSearchParams;
}

export default function SuccessSection({
  onNavigate,
  params,
}: SuccessSectionProps) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const redirectUrl = params.get("redirect_url") || "/";
  const source = params.get("source");

  const verified = user?.email?.verification_status === "verified";
  const email = params.get("email");

  // Auto redirect if verified
  useEffect(() => {
    if (!user || !authLoading) return;
    if (verified) {
      const timer = setTimeout(() => router.push(redirectUrl), 3000);
      return () => clearTimeout(timer);
    }
    setIsMounted(true);
  }, [authLoading, user, verified, redirectUrl, router]);

  const handleEmailVerificationRequest = async () => {
    setLoading(true);
    try {
      const headers = await getDeviceHeaders();

      const response = await api.get(
        `/request-email-verification?request_email=${email}`,
        {
          headers: { ...headers },
        }
      );
      if (response.status === 200) {
        router.push(response.data.redirect_url);
        console.log(response);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  if (!isMounted)
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex justify-center items-center min-h-[70vh]"
      >
        <Card className="w-full max-w-sm shadow-lg rounded-2xl text-center p-4">
          <CardHeader>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="flex justify-center"
            >
              {verified ? (
                <CheckCircle2 className="text-green-500 w-16 h-16 mb-3" />
              ) : (
                <MailCheck className="text-blue-500 w-16 h-16 mb-3" />
              )}
            </motion.div>

            <CardTitle className="text-2xl font-semibold">
              {verified
                ? "Welcome Back 🎉"
                : source === "register"
                ? "Registration Successful 🎉"
                : "Login Successful 🚀"}
            </CardTitle>

            <CardDescription>
              {verified
                ? "Redirecting to your dashboard..."
                : "Please verify your email to activate your account."}
            </CardDescription>
          </CardHeader>

          {!verified && (
            <CardContent>
              {email && (
                <p className="text-sm text-gray-600">
                  A verification code will be sent to:
                  <br />
                  <span className="font-medium text-gray-900">{email}</span>
                </p>
              )}
            </CardContent>
          )}

          <CardFooter className="flex flex-col items-center gap-3">
            {verified ? (
              <Button
                onClick={() => router.push(redirectUrl)}
                className="w-full"
              >
                Go to Dashboard
              </Button>
            ) : (
              <Button
                onClick={handleEmailVerificationRequest}
                disabled={loading}
                className="w-full"
              >
                {loading ? "Processing..." : "Proceed to Verify"}
              </Button>
            )}
          </CardFooter>
        </Card>
      </motion.div>
    );
}
