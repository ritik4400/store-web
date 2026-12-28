import { apiClient } from "@/lib/api/client";
import type { PasswordValues, ProfileValues } from "./schemas";

export type Profile = {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  role: "Customer" | "Admin";
  isActive: boolean;
  createdAt: string;
};

const BASE = "/api/backend/profile";

export const getProfile = () => apiClient<Profile>(BASE);

export const updateProfile = ({ fullName, phoneNumber }: ProfileValues) =>
  apiClient(BASE, { method: "PUT", body: { fullName, phoneNumber: phoneNumber || null } });

export const changePassword = ({ currentPassword, newPassword }: PasswordValues) =>
  apiClient(`${BASE}/password`, { method: "PUT", body: { currentPassword, newPassword } });