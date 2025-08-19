import React from "react";
import { KPICard } from "@/components/KPICard";
import { Swimlane } from "@/components/Swimlane";
import Link from "next/link";

export default function Home() {
  return (
    <div className="px-6 md:px-10 max-w-7xl mx-auto py-12 space-y-12">
      <section className="text-center space-y-5">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">From requisition to onboarding—one clear path.</h1>
        <p className="text-ink-600 max-w-2xl mx-auto">Faster time-to-hire. Higher quality. Consistent, inclusive candidate experience. Built for Hiring Managers, HR, and Interviewers.</p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/phases/define-authorize" className="inline-flex items-center rounded-xl2 bg-ink-900 text-white px-5 py-3 shadow-soft hover:bg-ink-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-500 transition">Start here: Kick off a requisition</Link>
          <Link href="/roles" className="inline-flex items-center rounded-xl2 border border-ink-300 px-5 py-3 hover:bg-ink-50 transition">Understand your role</Link>
        </div>
      </section>

      <section aria-labelledby="kpis" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <h2 id="kpis" className="sr-only">Process KPIs</h2>
        <KPICard label="Time-to-Hire" value="28d" helper="Median last quarter" />
        <KPICard label="Pass-through Rate" value="12%" helper="Application → Offer" />
        <KPICard label="Candidate NPS" value="+54" helper="Rolling 90 days" />
      </section>

      <section aria-labelledby="diagram" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="diagram" className="text-2xl font-semibold">Interactive Swimlane Diagram</h2>
          <Link href="/phases/define-authorize" className="text-ink-700 hover:text-ink-900">Explore phases →</Link>
        </div>
        <p className="text-ink-600">Three lanes—Hiring Manager (HM), HR/Recruiter (HR), and ATS—show each step, decision, automation, and loop.</p>
        <Swimlane />
      </section>
    </div>
  )
}
