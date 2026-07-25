import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  Building,
  Calendar,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";
import { requireAuth } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";
import { StatusBadge } from "@/components/leads/status-badge";
import { LeadDetailsActions } from "@/components/leads/lead-details-actions";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Lead Details — Lead Management Platform",
};

interface LeadDetailPageProps {
  params: { id: string };
}

export default async function LeadDetailPage({ params }: LeadDetailPageProps) {
  const user = await requireAuth();
  const { id } = params;

  const lead = await prisma.lead.findUnique({
    where: { id },
    include: {
      assignee: {
        select: { id: true, name: true, email: true, role: true },
      },
      notes: {
        orderBy: { createdAt: "desc" },
        include: {
          author: { select: { id: true, name: true, email: true } },
        },
      },
      activities: {
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, name: true, email: true } },
        },
      },
    },
  });

  if (!lead) {
    notFound();
  }

  // Permission Guard: Member can only access their assigned leads
  if (user.role === "MEMBER" && lead.assigneeId !== user.id) {
    redirect("/dashboard");
  }

  // Fetch team members list for assignment drop-down
  const members = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true },
    orderBy: { name: "asc" },
  });

  // Map database dates to ISO strings for client component compatibility
  const noteItems = lead.notes.map((note) => ({
    id: note.id,
    content: note.content,
    createdAt: note.createdAt.toISOString(),
    author: {
      id: note.author.id,
      name: note.author.name,
      email: note.author.email,
    },
  }));

  const activityItems = lead.activities.map((act) => ({
    id: act.id,
    action: act.action,
    details: act.details,
    createdAt: act.createdAt.toISOString(),
    user: act.user
      ? {
          id: act.user.id,
          name: act.user.name,
          email: act.user.email,
        }
      : null,
  }));

  return (
    <div className="space-y-6">
      {/* Top Header / Back Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className={buttonVariants({ variant: "ghost", size: "sm" }) + " -ml-2 text-slate-500"}
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Back to Leads
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{lead.name}</h1>
            <StatusBadge status={lead.status} />
          </div>
        </div>
      </div>

      {/* Main Details and Actions Split Grid */}
      <div className="space-y-6">
        {/* Contact Info Card (Static layout) */}
        <Card className="rounded-xl border border-slate-200 bg-white shadow-xs">
          <CardHeader className="border-b border-slate-100 bg-slate-50/50">
            <CardTitle className="text-base font-semibold text-slate-900">
              Contact Information
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Lead details captured from form
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-slate-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Email Address</p>
                  <a
                    href={`mailto:${lead.email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-600 underline"
                  >
                    {lead.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-slate-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Phone Number</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {lead.phone || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building className="h-4 w-4 text-slate-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Company</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {lead.company || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="h-4 w-4 text-slate-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Created Date</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {new Date(lead.createdAt).toLocaleString("en-US", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
              </div>
            </div>

            {lead.message && (
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="h-4 w-4 text-slate-400" />
                  <p className="text-xs text-slate-500 font-medium">Original Message</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 whitespace-pre-wrap">
                  {lead.message}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Interactive Operations Component: Notes, status change, timeline, assignee selector */}
        <LeadDetailsActions
          leadId={lead.id}
          initialStatus={lead.status}
          initialAssigneeId={lead.assigneeId}
          userRole={user.role}
          members={members}
          initialNotes={noteItems}
          initialActivities={activityItems}
        />
      </div>
    </div>
  );
}
