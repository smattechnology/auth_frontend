"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import api from "@/lib/api";
import { getDeviceHeaders } from "@/lib/device";
import type { User } from "@/types";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // ✅ Fetch user data
  const getAuth = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const headers = await getDeviceHeaders();
      const response = await api.get("/auth", {
        headers,
        timeout: 8000,
        validateStatus: (status) => status >= 200 && status < 500,
      });

      if (response.status === 200 && response.data?.user) {
        setUser(response.data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("🔴 Auth check failed:", err);
      setError("Failed to fetch authentication data.");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Optimized logout function
  const logout = useCallback(async () => {
    try {
      const headers = await getDeviceHeaders();

      await api.get("/logout", {
        headers,
        timeout: 6000,
        validateStatus: (status) => status >= 200 && status < 500,
      });

      // Clear user state immediately
      setUser(null);

      // Optional: clear tokens (if stored in localStorage/cookies)
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");

      // Optional: navigate to login page or reload
      router.push("/auth?section=login");
    } catch (err) {
      console.error("🔴 Logout failed:", err);
      // Fallback: still clear user state locally
      setUser(null);
    }
  }, [router]);

  useEffect(() => {
    getAuth();
  }, [getAuth]);

  return (
    <AuthContext.Provider
      value={{ user, loading, error, refreshAuth: getAuth, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook for easy access
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
