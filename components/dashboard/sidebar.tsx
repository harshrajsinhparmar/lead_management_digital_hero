"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, LayoutDashboard, Shield, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  userRole?: "ADMIN" | "MEMBER";
  className?: string;
  onNavClick?: () => void;
}

export function Sidebar({ userRole, className, onNavClick }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Leads Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: pathname === "/dashboard" || pathname.startsWith("/dashboard/leads"),
    },
    ...(userRole === "ADMIN"
      ? [
          {
            label: "User Management",
            href: "/admin/users",
            icon: Users,
            active: pathname.startsWith("/admin"),
          },
        ]
      : []),
  ];

  return (
    <aside className={cn("flex flex-col h-full bg-slate-900 text-slate-300 w-64 border-r border-slate-800", className)}>
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
          DH
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white tracking-wide">Digital Heroes</h2>
          <p className="text-xs text-slate-400">Lead Platform</p>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <p className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Navigation
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavClick}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                item.active
                  ? "bg-slate-800 text-white shadow-xs"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              )}
            >
              <Icon className={cn("h-4 w-4", item.active ? "text-blue-400" : "text-slate-400")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer Info & Sign Out */}
      <div className="p-4 border-t border-slate-800 space-y-3">
        <div className="px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-800 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 font-medium text-slate-300 mb-0.5">
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            Role: <span className="text-white font-semibold">{userRole || "MEMBER"}</span>
          </div>
          <p className="text-[11px] text-slate-400 truncate">
            {userRole === "ADMIN" ? "Full access & assignment" : "Assigned leads only"}
          </p>
        </div>

        <Button
          variant="ghost"
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <LogOut className="mr-2 h-4 w-4 text-slate-400" />
          Sign out
        </Button>
      </div>
    </aside>
  );
}
