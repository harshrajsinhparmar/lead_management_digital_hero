import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Thank You — Lead Management Platform",
};

export default function ThankYouPage() {
  return (
    <div className="flex-1 bg-slate-50 py-16 px-6 flex items-center justify-center">
      <Card className="max-w-md w-full rounded-xl border border-slate-200 bg-white shadow-sm text-center p-8">
        <CardContent className="space-y-6 pt-2">
          <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Lead Submitted!
            </h1>
            <p className="text-sm text-slate-600">
              Thank you for reaching out. We have received your submission and
              our sales team will contact you shortly.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className={buttonVariants({ variant: "outline" }) + " w-full justify-center"}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Submit Another Request
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
