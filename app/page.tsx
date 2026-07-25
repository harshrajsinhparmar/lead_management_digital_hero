import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { PublicLeadForm } from "@/components/leads/public-lead-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Get in Touch — Lead Management Platform",
  description: "Capture, track, and convert sales leads effortlessly.",
};

export default function HomePage() {
  return (
    <div className="flex-1 bg-slate-50 py-12 px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header / Brand Banner */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            Lead Management Platform
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Let&apos;s build something great together
          </h1>
          <p className="text-base text-slate-600 max-w-lg mx-auto">
            Fill out the form below to share your inquiry. Our team will review
            your message and get back to you promptly.
          </p>
        </div>

        {/* Lead Capture Card */}
        <Card className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <CardHeader className="border-b border-slate-100 bg-slate-50/50">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Submit an Inquiry
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Provide your details and message so we can assign the best team member.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <PublicLeadForm />
          </CardContent>
        </Card>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-slate-200">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-slate-900">Fast Response</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Our sales team monitors incoming leads in real-time.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-slate-200">
            <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-slate-900">Secure & Confidential</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Your contact details are protected and never shared.
              </p>
            </div>
          </div>
        </div>

        {/* Admin/Team Login Shortcut */}
        <div className="text-center pt-2">
          <Link href="/login" className="inline-flex items-center text-xs text-slate-500 hover:text-slate-900 font-medium">
            Team Member Sign In <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
