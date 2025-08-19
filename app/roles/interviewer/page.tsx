import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Interviewer</h1>
        <p className="text-ink-600">Your responsibilities, phase tasks, and shortcuts.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Responsibilities <span className="text-ink-500 text-sm">(RACI)</span></h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Prepare: read JD, resume, and assigned focus area.</li>
          <li>Conduct structured, behavioral interviews.</li>
          <li>Record notes in ATS before the day ends (24h SLA).</li>
          <li>Flag bias and ensure fairness.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/phases/interview-assess#templates" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Open today’s interview kit</Link>
          <Link href="/phases/interview-assess#quality" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Submit feedback</Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Common Pitfalls & Best Practices</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Ask the same questions of all candidates.</li>
          <li>Score independently before group discussion.</li>
          <li>Be specific—evidence beats vibes.</li>
        </ul>
      </section>
    </div>
  )
}
