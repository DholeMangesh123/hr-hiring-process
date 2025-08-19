import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Hiring Manager</h1>
        <p className="text-ink-600">Your responsibilities, phase tasks, and shortcuts.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Responsibilities <span className="text-ink-500 text-sm">(RACI)</span></h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Define business outcomes, must-haves vs nice-to-haves, and success metrics.</li>
          <li>Author and approve Job Description (JD).</li>
          <li>Participate in structured interviews and decide promptly.</li>
          <li>Ensure feedback within 24h (SLA).</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/phases/define-authorize#templates" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Create JD</Link>
          <Link href="/phases/schedule-interviews" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Plan interview loop</Link>
          <Link href="/phases/interview-assess#quality" className="inline-flex items-center rounded-xl2 border border-ink-300 px-4 py-2 hover:bg-ink-50">Submit feedback</Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Common Pitfalls & Best Practices</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Writing laundry-list JDs—focus on outcomes and impact.</li>
          <li>Unstructured interviews—use the scorecards and anchored rubrics.</li>
          <li>Slow feedback—delays hurt candidate experience and offer acceptance.</li>
        </ul>
      </section>
    </div>
  )
}
