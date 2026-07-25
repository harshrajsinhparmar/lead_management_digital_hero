"use client";

import { useState } from "react";
import { Menu, X, User as UserIcon, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "./sidebar";
import type { Session } from "next-auth";

interface HeaderProps {
  user: Session["user"];
}

export function Header({ user }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <h1 className="text-lg font-semibold text-slate-900 hidden sm:block">
            Lead Management System
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="h-7 w-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 text-xs font-bold">
              {user.name ? user.name.charAt(0).toUpperCase() : <UserIcon className="h-4 w-4" />}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-medium text-slate-900 leading-tight">
                {user.name || user.email}
              </p>
              <p className="text-[11px] text-slate-500 leading-tight">{user.email}</p>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                user.role === "ADMIN"
                  ? "bg-purple-100 text-purple-700 border border-purple-200"
                  : "bg-slate-100 text-slate-700 border border-slate-200"
              }`}
            >
              {user.role === "ADMIN" ? (
                <ShieldCheck className="h-3 w-3 text-purple-600" />
              ) : (
                <UserIcon className="h-3 w-3 text-slate-500" />
              )}
              {user.role}
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 w-64 max-w-xs flex-1">
            <Sidebar userRole={user.role} onNavClick={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
