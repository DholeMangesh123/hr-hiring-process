import React from "react";
import Link from "next/link";

const phases = [
  ["Define & Authorize","/phases/define-authorize"],
  ["Attract & Collect","/phases/attract-collect"],
  ["Phone Screen","/phases/phone-screen"],
  ["Schedule Interviews","/phases/schedule-interviews"],
  ["Interview & Assess","/phases/interview-assess"],
  ["Offer & Closing","/phases/offer-closing"],
  ["Onboarding","/phases/onboarding"]
]

export default function Phases() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-8">
      <h1 className="text-3xl font-semibold">Phases</h1>
      <p className="text-ink-600">Each phase includes goals, steps, templates, ATS automations, and quality gates.</p>
      <ol className="space-y-3">
        {phases.map(([label,href], i) => (
          <li key={href} className="rounded-xl2 border border-ink-200 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-white">{i+1}</span>
              <span className="font-medium">{label}</span>
            </div>
            <Link href={href} className="text-ink-700">Open →</Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
