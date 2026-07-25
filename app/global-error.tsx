"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("GlobalError caught root layout exception:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-xl border border-slate-200 bg-white shadow-sm text-center p-8 space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
            <AlertTriangle className="h-10 w-10 text-red-600" />
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold text-slate-900">
              Critical System Error
            </h1>
            <p className="text-sm text-slate-500">
              A critical failure occurred rendering the main layout template.
            </p>
          </div>

          <div className="pt-2">
            <Button onClick={() => reset()} size="sm" className="gap-1.5 w-full justify-center">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset System State
            </Button>
          </div>
        </div>
      </body>
    </html>
  );
}
