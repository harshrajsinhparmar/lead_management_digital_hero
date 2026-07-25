"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  FileText,
  User,
  Send,
  MessageSquare,
  Clock,
  History,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { LeadStatus } from "@prisma/client";

interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  role: string;
}

interface NoteItem {
  id: string;
  content: string;
  createdAt: string;
  author: {
    id: string;
    name: string | null;
    email: string;
  };
}

interface ActivityItem {
  id: string;
  action: string;
  details: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
    email: string;
  } | null;
}

interface LeadDetailsActionsProps {
  leadId: string;
  initialStatus: LeadStatus;
  initialAssigneeId: string | null;
  userRole: "ADMIN" | "MEMBER";
  members: UserProfile[];
  initialNotes: NoteItem[];
  initialActivities: ActivityItem[];
}

export function LeadDetailsActions({
  leadId,
  initialStatus,
  initialAssigneeId,
  userRole,
  members,
  initialNotes,
  initialActivities,
}: LeadDetailsActionsProps) {
  const router = useRouter();

  // Status & Assignee States
  const [status, setStatus] = useState<LeadStatus>(initialStatus);
  const [assigneeId, setAssigneeId] = useState<string | null>(initialAssigneeId);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isUpdatingAssignee, setIsUpdatingAssignee] = useState(false);

  // Notes & Activities Local State
  const [notes, setNotes] = useState<NoteItem[]>(initialNotes);
  const [activities, setActivities] = useState<ActivityItem[]>(initialActivities);
  const [newNote, setNewNote] = useState("");
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);

  // Status Mutation Handler
  const handleStatusChange = async (newStatus: LeadStatus) => {
    if (newStatus === status) return;
    setIsUpdatingStatus(true);

    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update status");
        return;
      }

      setStatus(newStatus);
      toast.success("Lead status updated successfully");

      const updatedLeadRes = await fetch(`/api/leads/${leadId}`);
      if (updatedLeadRes.ok) {
        const updatedLeadData = await updatedLeadRes.json();
        setActivities(updatedLeadData.data.activities || []);
      }

      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Assignee Mutation Handler
  const handleAssigneeChange = async (newAssigneeId: string) => {
    const targetAssigneeId = newAssigneeId === "unassigned" ? null : newAssigneeId;
    if (targetAssigneeId === assigneeId) return;
    setIsUpdatingAssignee(true);

    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assigneeId: targetAssigneeId }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to assign lead");
        return;
      }

      setAssigneeId(targetAssigneeId);
      toast.success("Lead assignment updated successfully");

      const updatedLeadRes = await fetch(`/api/leads/${leadId}`);
      if (updatedLeadRes.ok) {
        const updatedLeadData = await updatedLeadRes.json();
        setActivities(updatedLeadData.data.activities || []);
      }

      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsUpdatingAssignee(false);
    }
  };

  // Note Submission Handler
  const handleNoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setIsSubmittingNote(true);

    try {
      const res = await fetch(`/api/leads/${leadId}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newNote.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to add note");
        return;
      }

      setNotes([data.data, ...notes]);
      setNewNote("");
      toast.success("Note added successfully");

      const updatedLeadRes = await fetch(`/api/leads/${leadId}`);
      if (updatedLeadRes.ok) {
        const updatedLeadData = await updatedLeadRes.json();
        setActivities(updatedLeadData.data.activities || []);
      }

      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmittingNote(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Lead details list & notes on Left Column */}
      <div className="lg:col-span-2 space-y-6">
        {/* Notes list and creation */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <div className="border-b border-slate-100 bg-slate-50/50 p-6 flex flex-row items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                Notes & Internal Comments ({notes.length})
              </h3>
              <p className="text-xs text-slate-500">
                Team feedback and update history
              </p>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Note Input Composer */}
            <form onSubmit={handleNoteSubmit} className="space-y-3">
              <div className="relative">
                <Textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Type an internal note or update details..."
                  rows={3}
                  disabled={isSubmittingNote}
                  className="resize-none"
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" disabled={isSubmittingNote || !newNote.trim()} size="sm">
                  {isSubmittingNote ? (
                    <>
                      <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    <>
                      <Send className="mr-1.5 h-3.5 w-3.5" />
                      Add Note
                    </>
                  )}
                </Button>
              </div>
            </form>

            {/* Note List display */}
            <div className="border-t border-slate-100 pt-6">
              {notes.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-6 text-center text-slate-500">
                  <MessageSquare className="h-8 w-8 text-slate-300 mb-2" />
                  <p className="text-xs italic">No notes recorded yet.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-slate-800">
                          {note.author.name || note.author.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(note.createdAt).toLocaleString("en-US", {
                            dateStyle: "short",
                            timeStyle: "short",
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 whitespace-pre-wrap">{note.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column actions panel */}
      <div className="space-y-6">
        {/* Status & Assignee Controls */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-xs p-6 space-y-5">
          <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
            Lead Status & Assignee
          </h3>

          {/* Status Dropdown */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 block">
              Current Stage
            </label>
            <div className="relative">
              {isUpdatingStatus && (
                <Loader2 className="absolute right-3 top-2.5 h-4 w-4 animate-spin text-blue-600 z-10" />
              )}
              <select
                data-testid="lead-status-select"
                value={status}
                disabled={isUpdatingStatus}
                onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
                className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-900 disabled:opacity-50"
              >
                <option value="NEW">NEW</option>
                <option value="CONTACTED">CONTACTED</option>
                <option value="QUALIFIED">QUALIFIED</option>
                <option value="PROPOSAL">PROPOSAL</option>
                <option value="NEGOTIATION">NEGOTIATION</option>
                <option value="WON">WON</option>
                <option value="LOST">LOST</option>
              </select>
            </div>
          </div>

          {/* Assignee Selector Dropdown */}
          <div className="space-y-2 pt-3 border-t border-slate-100">
            <label className="text-xs font-semibold text-slate-500 block">
              Assigned Representative
            </label>
            {userRole === "ADMIN" ? (
              <div className="relative">
                {isUpdatingAssignee && (
                  <Loader2 className="absolute right-3 top-2.5 h-4 w-4 animate-spin text-blue-600 z-10" />
                )}
                <select
                  data-testid="lead-assignee-select"
                  value={assigneeId || "unassigned"}
                  disabled={isUpdatingAssignee}
                  onChange={(e) => handleAssigneeChange(e.target.value)}
                  className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-900 disabled:opacity-50"
                >
                  <option value="unassigned">Unassigned</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name || member.email}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <User className="h-4 w-4 text-blue-600 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    {members.find((m) => m.id === assigneeId)?.name ||
                      members.find((m) => m.id === assigneeId)?.email ||
                      "Unassigned"}
                  </p>
                  <p className="text-[10px] text-slate-500">Only admins can assign leads</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Activity timeline logs */}
        <div
          className="rounded-xl border border-slate-200 bg-white shadow-xs p-6"
          data-testid="lead-activity-trail"
        >
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
            <History className="h-4 w-4 text-purple-600" />
            Activity Trail ({activities.length})
          </h3>

          {activities.length === 0 ? (
            <p className="text-xs text-slate-500 italic py-4 text-center">
              No activities logged.
            </p>
          ) : (
            <div className="relative pl-4 border-l border-slate-200 space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {activities.map((act) => (
                <div key={act.id} className="relative group text-xs">
                  <div className="absolute -left-[21px] top-1 h-2 w-2 rounded-full bg-blue-600 ring-4 ring-white" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-slate-900">{act.action}</p>
                    {act.details && <p className="text-slate-600">{act.details}</p>}
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 pt-0.5">
                      <Clock className="h-3 w-3 shrink-0" />
                      <span>
                        {new Date(act.createdAt).toLocaleString("en-US", {
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                      </span>
                      {act.user && <span>• by {act.user.name || act.user.email}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
