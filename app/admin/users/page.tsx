import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth-guard";
import { UserList } from "@/components/admin/user-list";

export const metadata: Metadata = {
  title: "User Management — Admin Panel",
};

export default async function AdminUsersPage() {
  const user = await requireAdmin();

  return <UserList currentUserId={user.id} />;
}
