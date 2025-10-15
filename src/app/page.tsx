"use client";
import AvatarDropdown from "@/components/AvatarDropdown";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthProvider";
import api from "@/lib/api";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleRootClick = async () => {
    router.push("/auth?section=login");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      {/* Theme Toggle in top-right */}
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="">
        <AvatarDropdown user={user} onSignOut={logout} />
      </div>
    </div>
  );
}
