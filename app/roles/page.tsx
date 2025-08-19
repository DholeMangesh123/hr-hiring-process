import React from "react";
import Link from "next/link";

const roles = [
  { href: "/roles/hiring-manager", title: "Hiring Manager", desc: "Define the need, craft outcomes, interview, decide."},
  { href: "/roles/hr-recruiter", title: "HR/Recruiter", desc: "Source, screen, coordinate, offer, onboard."},
  { href: "/roles/interviewer", title: "Interviewer", desc: "Assess fairly with structured scorecards and timely feedback."},
]

export default function Roles() {
  return (
    <div className="px-6 md:px-10 max-w-6xl mx-auto py-12 space-y-8">
      <h1 className="text-3xl font-semibold">Roles & Responsibilities</h1>
      <p className="text-ink-600">Clear ownership with RACI tags, quick actions, and best practices.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map(r => (
          <Link key={r.href} href={r.href} className="rounded-xl2 border border-ink-200 p-6 hover:shadow-soft transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500">
            <h2 className="text-xl font-semibold">{r.title}</h2>
            <p className="text-ink-600 mt-2">{r.desc}</p>
            <span className="inline-block mt-4 text-ink-700">Open →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
