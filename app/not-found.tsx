import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen py-16 px-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full rounded-xl border border-slate-200 bg-white shadow-sm text-center p-8 space-y-6">
        <div className="mx-auto w-16 h-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center">
          <Compass className="h-10 w-10 text-slate-600 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold text-slate-900">
            Page not found
          </h1>
          <p className="text-sm text-slate-500">
            The page you are looking for does not exist or has been relocated.
          </p>
        </div>

        <div className="pt-2">
          <Link href="/" className={buttonVariants({ variant: "outline" }) + " w-full justify-center"}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
