"use client";

import { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service if available
    console.error("ErrorBoundary caught an uncaught exception:", error);
  }, [error]);

  return (
    <div className="flex-1 bg-slate-50 min-h-screen py-16 px-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full rounded-xl border border-slate-200 bg-white shadow-sm text-center p-8 space-y-6">
        <div className="mx-auto w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
          <AlertCircle className="h-10 w-10 text-red-600" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold text-slate-900">
            Something went wrong
          </h1>
          <p className="text-sm text-slate-500">
            An unexpected application error occurred. Our team has been notified.
          </p>
          {error.message && (
            <p className="text-xs font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-slate-600 select-all break-all text-left">
              Error: {error.message}
            </p>
          )}
        </div>

        <div className="flex gap-3 justify-center pt-2">
          <Button variant="outline" onClick={() => window.location.reload()} size="sm">
            Reload Page
          </Button>
          <Button onClick={() => reset()} size="sm" className="gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" />
            Try again
          </Button>
        </div>
      </div>
    </div>
  );
}
