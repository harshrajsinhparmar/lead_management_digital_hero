"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Inbox,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Building,
  User,
  Calendar,
} from "lucide-react";
import { StatusBadge } from "./status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { LeadStatus } from "@prisma/client";

interface Assignee {
  id: string;
  name: string | null;
  email: string;
  role: string;
}

export interface LeadItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string | null;
  status: LeadStatus;
  assigneeId: string | null;
  assignee: Assignee | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    notes: number;
    activities: number;
  };
}

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface LeadTableProps {
  userRole: "ADMIN" | "MEMBER";
  members?: Assignee[];
}

export function LeadTable({ userRole, members = [] }: LeadTableProps) {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  // Filters state
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [page, setPage] = useState(1);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const params = new URLSearchParams();
      params.set("page", page.toString());
      params.set("limit", "10");

      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);
      if (assigneeFilter && userRole === "ADMIN") {
        params.set("assigneeId", assigneeFilter);
      }

      const res = await fetch(`/api/leads?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch leads");

      const data = await res.json();
      setLeads(data.data || []);
      setPagination(data.pagination || { total: 0, page: 1, limit: 10, totalPages: 1 });
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [page, search, statusFilter, assigneeFilter, userRole]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchLeads();
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setAssigneeFilter("");
    setPage(1);
  };

  const hasActiveFilters = Boolean(search || statusFilter || assigneeFilter);

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <form onSubmit={handleSearchSubmit} className="flex-1 min-w-[240px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search leads by name, email, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="flex items-center gap-1.5 min-w-[150px]">
            <Filter className="h-4 w-4 text-slate-400 shrink-0" />
            <select
              aria-label="Filter by lead status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              <option value="">All Statuses</option>
              <option value="NEW">NEW</option>
              <option value="CONTACTED">CONTACTED</option>
              <option value="QUALIFIED">QUALIFIED</option>
              <option value="PROPOSAL">PROPOSAL</option>
              <option value="NEGOTIATION">NEGOTIATION</option>
              <option value="WON">WON</option>
              <option value="LOST">LOST</option>
            </select>
          </div>

          {/* Assignee Filter (Admin only) */}
          {userRole === "ADMIN" && (
            <div className="flex items-center gap-1.5 min-w-[160px]">
              <select
                aria-label="Filter by assignee"
                value={assigneeFilter}
                onChange={(e) => {
                  setAssigneeFilter(e.target.value);
                  setPage(1);
                }}
                className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
              >
                <option value="">All Assignees</option>
                <option value="unassigned">Unassigned</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name || member.email}
                  </option>
                ))}
              </select>
            </div>
          )}

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-xs text-slate-500 hover:text-slate-900 h-9"
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Main Data Table View */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-500 space-y-3">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <p className="text-sm font-medium">Loading leads pipeline…</p>
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
            <p className="text-sm text-red-500 font-medium">
              Could not load leads. Please try again.
            </p>
            <Button variant="outline" size="sm" onClick={() => fetchLeads()}>
              Retry
            </Button>
          </div>
        ) : leads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <Inbox className="h-12 w-12 text-slate-300 mb-3" />
            <h3 className="text-base font-semibold text-slate-900">No leads found</h3>
            <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
              {hasActiveFilters
                ? "No leads match your current search and filter parameters."
                : "New leads submitted via the public capture form will appear here."}
            </p>
            {hasActiveFilters && (
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="w-[200px]">Lead Name</TableHead>
                  <TableHead className="w-[220px]">Email & Phone</TableHead>
                  <TableHead className="w-[160px]">Company</TableHead>
                  <TableHead className="w-[130px]">Status</TableHead>
                  <TableHead className="w-[160px]">Assignee</TableHead>
                  <TableHead className="w-[130px]">Submitted</TableHead>
                  <TableHead className="text-right w-[100px]">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead) => (
                  <TableRow key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                    <TableCell className="font-medium text-slate-900">
                      <Link
                        href={`/dashboard/leads/${lead.id}`}
                        className="hover:text-blue-600 hover:underline font-semibold block truncate"
                      >
                        {lead.name}
                      </Link>
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      <div className="font-mono text-slate-800">{lead.email}</div>
                      {lead.phone && (
                        <div className="text-[11px] text-slate-400">{lead.phone}</div>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      {lead.company ? (
                        <div className="flex items-center gap-1.5">
                          <Building className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{lead.company}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={lead.status} />
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      {lead.assignee ? (
                        <div className="flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="truncate font-medium text-slate-800">
                            {lead.assignee.name || lead.assignee.email}
                          </span>
                        </div>
                      ) : (
                        <span className="inline-flex items-center text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                          Unassigned
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        {new Date(lead.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link
                        href={`/dashboard/leads/${lead.id}`}
                        className={buttonVariants({ variant: "ghost", size: "xs" })}
                      >
                        <Eye className="mr-1.5 h-3.5 w-3.5" />
                        View
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Table Footer Pagination */}
        {!isLoading && !isError && leads.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50/50 text-xs text-slate-500">
            <div>
              Showing <span className="font-semibold text-slate-900">{(page - 1) * pagination.limit + 1}</span> to{" "}
              <span className="font-semibold text-slate-900">
                {Math.min(page * pagination.limit, pagination.total)}
              </span>{" "}
              of <span className="font-semibold text-slate-900">{pagination.total}</span> leads
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="xs"
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft className="h-3.5 w-3.5 mr-1" />
                Previous
              </Button>
              <span className="px-2 font-medium text-slate-700">
                Page {page} of {pagination.totalPages}
              </span>
              <Button
                variant="outline"
                size="xs"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next
                <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
