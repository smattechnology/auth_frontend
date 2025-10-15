export type DeviceType = "mobile" | "tablet" | "desktop" | "unknown";
export type DevicePlatform =
  | "windows"
  | "macos"
  | "linux"
  | "ios"
  | "android"
  | "unknown";

export interface DeviceCreate {
  device_type: DeviceType;
  platform: DevicePlatform;
  browser?: string;
  user_agent?: string;
  screen_resolution?: string;
  timezone?: string;
  language?: string;
  fingerprint?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
  device_info: DeviceCreate;
}

export type AuthSection =
  | "login"
  | "register"
  | "forgot-password"
  | "success"
  | "email-verification";

export type UserRole = "user" | "admin";

export type Status =
  | "active"
  | "inactive"
  | "rejected"
  | "revoked"
  | "disabled"
  | "deleted";

export type VerificationStatus =
  | "not_verified"
  | "pending"
  | "verified"
  | "rejected"
  | "expired"
  | "disabled";

export interface UserEmail {
  address: string;
  status: Status;
  verification_status: VerificationStatus;
  created_at: number;
  updated_at: number;
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  status: Status;
  email: UserEmail | null;
  first_name: string | null;
  last_name: string | null;
  created_at: number;
  updated_at: number;
}
