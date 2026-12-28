import type { CurrentUser } from "@/features/auth/types";

export type AdminUser = {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  role: CurrentUser["role"];
  isActive: boolean;
  createdAt: string;
};