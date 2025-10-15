"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import LoginSection from "@/components/layout/section/auth/LoginSection";
import RegisterSection from "@/components/layout/section/auth/RegisterSection";
import ForgotPasswordSection from "@/components/layout/section/auth/ForgotPasswordSection";
import { AuthSection } from "@/types";
import { useAuth } from "@/context/AuthProvider";
import { Card, CardContent } from "@/components/ui/card";
import SuccessSection from "@/components/layout/section/auth/SuccessSection";
import EmailVerificationSection from "@/components/layout/section/auth/EmailVerificationSection";

const AuthPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sectionParam = searchParams.get("section") as AuthSection | null;

  const [selectedSection, setSelectedSection] = useState<AuthSection>(
    sectionParam || "login"
  );

  const { user, loading, error } = useAuth();

  // Redirect authenticated users away
  // useEffect(() => {
  //   if (!loading && user) {
  //     const redirectTimer = setTimeout(() => router.replace("/"), 500);
  //     return () => clearTimeout(redirectTimer);
  //   }
  // }, [user, loading, router]);

  // Update section when query param changes
  useEffect(() => {
    if (sectionParam && sectionParam !== selectedSection) {
      setSelectedSection(sectionParam);
    }
  }, [sectionParam]);

  // Handle navigation between sections
  const handleNavigate = (section: AuthSection) => {
    setSelectedSection(section);
    router.push(`/auth?section=${section}`);
  };

  // Memoize renderSection to avoid re-renders
  const renderSection = useMemo(() => {
    switch (selectedSection) {
      case "login":
        return (
          <LoginSection onNavigate={handleNavigate} params={searchParams} />
        );
      case "register":
        return (
          <RegisterSection onNavigate={handleNavigate} params={searchParams} />
        );
      case "forgot-password":
        return (
          <ForgotPasswordSection
            onNavigate={handleNavigate}
            params={searchParams}
          />
        );
      case "success":
        return (
          <SuccessSection onNavigate={handleNavigate} params={searchParams} />
        );
      case "email-verification":
        return (
          <EmailVerificationSection
            onNavigate={handleNavigate}
            params={searchParams}
          />
        );
      default:
        return null;
    }
  }, [selectedSection, searchParams]);

  return (
    <div className="w-full h-screen flex justify-center items-center bg-muted/40 px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedSection}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="w-full max-w-sm"
        >
          {renderSection}
          {/* {loading ? (
            <Card className="w-full shadow-lg rounded-2xl flex justify-center items-center p-10">
              <CardContent className="flex flex-col items-center justify-center text-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
                <p className="text-sm text-muted-foreground">
                  Checking authentication...
                </p>
              </CardContent>
            </Card>
          ) : error ? (
            <Card className="w-full shadow-lg rounded-2xl p-6 text-center border-destructive/50">
              <p className="text-destructive font-medium mb-2">
                Authentication failed
              </p>
              <p className="text-sm text-muted-foreground">{error}</p>
            </Card>
          ) : (
            renderSection
          )} */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AuthPage;
