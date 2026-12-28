import { UserTable } from "@/features/admin/users/components/user-table";
import { parseProductQuery } from "@/features/catalog/query";

export default async function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  const { search, page } = parseProductQuery(await searchParams);

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Users</h1>
      <UserTable search={search} page={page ?? 1} />
    </>
  );
}