import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">HR / Recruiter</h1>
        <p className="text-ink-600">Your responsibilities, phase tasks, and shortcuts.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Responsibilities <span className="text-ink-500 text-sm">(RACI)</span></h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Publish JD in ATS and activate sourcing channels.</li>
          <li>Run phone screens with consistent scripts and rubrics.</li>
          <li>Schedule interviews, ensure notes are captured in ATS.</li>
          <li>Drive offer process and onboarding handoff.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/phases/attract-collect" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Bulk review applications</Link>
          <Link href="/phases/phone-screen#templates" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Phone screen now</Link>
          <Link href="/phases/offer-closing#templates" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Create offer</Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Common Pitfalls & Best Practices</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Inconsistent screening—stick to scripts and structured notes.</li>
          <li>Calendar ping-pong—propose times with buffers and confirmations.</li>
          <li>Late offers—prepare approvals and contingencies early.</li>
        </ul>
      </section>
    </div>
  )
}
