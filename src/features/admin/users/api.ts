import type { PagedResult } from "@/features/catalog/types";
import { apiClient } from "@/lib/api/client";
import type { AdminUser } from "./types";

const BASE = "/api/backend/admin/users";

export function getAdminUsers({ search, page }: { search?: string; page: number }) {
  const params = new URLSearchParams({ page: String(page), pageSize: "20" });
  if (search) params.set("search", search);
  return apiClient<PagedResult<AdminUser>>(`${BASE}?${params}`);
}

export const setUserActive = ({ id, isActive }: { id: string; isActive: boolean }) =>
  apiClient(`${BASE}/${encodeURIComponent(id)}/status`, { method: "PATCH", body: { isActive } });

export const setUserRole = ({ id, role }: { id: string; role: AdminUser["role"] }) =>
  apiClient(`${BASE}/${encodeURIComponent(id)}/role`, { method: "PATCH", body: { role } });