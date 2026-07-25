import type { Metadata } from "next";
import { requireAuth } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";
import { LeadTable } from "@/components/leads/lead-table";

export const metadata: Metadata = {
  title: "Leads Dashboard — Lead Management Platform",
};

export default async function DashboardPage() {
  const user = await requireAuth();

  let members: { id: string; name: string | null; email: string; role: string }[] = [];
  if (user.role === "ADMIN") {
    members = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true },
      orderBy: { name: "asc" },
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Leads Pipeline
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {user.role === "ADMIN"
              ? "Oversee and assign leads across your sales team"
              : "Track and manage leads assigned to you"}
          </p>
        </div>
      </div>

      <LeadTable userRole={user.role} members={members} />
    </div>
  );
}
