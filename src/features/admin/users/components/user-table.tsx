"use client";

import { useQuery } from "@tanstack/react-query";
import Form from "next/form";
import { toast } from "sonner";
import { Pagination } from "@/components/shared/pagination";
import { LoadError, Loading } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/features/auth/hooks";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { formatDate } from "@/lib/format";
import { getAdminUsers, setUserActive, setUserRole } from "../api";
import type { AdminUser } from "../types";

function usersHref(search: string | undefined, page: number) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/admin/users?${query}` : "/admin/users";
}

export function UserTable({ search, page }: { search?: string; page: number }) {
  const { data: me } = useCurrentUser();
  const { data, isError, refetch } = useQuery({
    queryKey: ["admin", "users", search, page],
    queryFn: () => getAdminUsers({ search, page }),
  });
  const active = useAuthedMutation(setUserActive, ["admin"]);
  const role = useAuthedMutation(setUserRole, ["admin"]);
  const busy = active.isPending || role.isPending;

  function toggleActive(user: AdminUser) {
    const verb = user.isActive ? "Deactivate" : "Activate";
    if (!window.confirm(`${verb} ${user.fullName}?`)) return;
    active.mutate(
      { id: user.id, isActive: !user.isActive },
      { onSuccess: () => toast.success(`User ${verb.toLowerCase()}d`) },
    );
  }

  function toggleRole(user: AdminUser) {
    const next = user.role === "Admin" ? "Customer" : "Admin";
    if (!window.confirm(`Change ${user.fullName} to ${next}?`)) return;
    role.mutate({ id: user.id, role: next }, { onSuccess: () => toast.success("Role changed") });
  }

  return (
    <>
      <Form action="/admin/users" className="mb-4 flex gap-2">
        <input key={search} name="search" type="search" defaultValue={search} maxLength={100} placeholder="Search users" aria-label="Search users" className="h-11 w-full max-w-sm rounded-lg border border-border bg-surface px-3" />
        <Button type="submit" variant="secondary">Search</Button>
      </Form>

      {!data ? (
        isError
          ? <LoadError message="Could not load users." onRetry={() => refetch()} />
          : <Loading label="Loading users" />
      ) : (
        <>
          {data.items.length === 0 ? (
            <p className="text-muted">No users found.</p>
          ) : (
            <div className="relative overflow-x-auto rounded-card border border-border bg-surface">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="border-b border-border text-muted">
                  <tr>
                    {["Name", "Email", "Phone", "Role", "Status", "Joined", "Actions"].map((title) => (
                      <th key={title} scope="col" className="p-3 font-medium">{title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.items.map((user) => (
                    <tr key={user.id}>
                      <th scope="row" className="p-3 font-semibold">{user.fullName}</th>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">{user.phoneNumber ?? "-"}</td>
                      <td className="p-3">{user.role}</td>
                      <td className="p-3">{user.isActive ? "Active" : <span className="text-danger">Inactive</span>}</td>
                      <td className="p-3">{formatDate(user.createdAt)}</td>
                      <td className="p-3">
                        {user.id === me?.id ? (
                          <span className="text-muted">You</span>
                        ) : (
                          <span className="flex gap-3">
                            <button type="button" disabled={busy} onClick={() => toggleRole(user)} className="cursor-pointer text-primary underline disabled:opacity-50">
                              {user.role === "Admin" ? "Make customer" : "Make admin"}
                            </button>
                            <button type="button" disabled={busy} onClick={() => toggleActive(user)} className="cursor-pointer text-danger underline disabled:opacity-50">
                              {user.isActive ? "Deactivate" : "Activate"}
                            </button>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Pagination page={page} totalPages={data.totalPages} hrefFor={(target) => usersHref(search, target)} />
        </>
      )}
    </>
  );
}