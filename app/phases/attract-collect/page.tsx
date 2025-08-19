import React from "react";
import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Attract & Collect – Hiring Process",
  description: "Open the funnel, collect applications and triage efficiently and fairly."
}
export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Attract & Collect</h1>
        <p className="text-ink-600">Open the funnel, collect applications and triage efficiently and fairly.</p>
      </header>

      <section aria-labelledby="io" className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl2 border border-ink-200 p-5">
          <h2 className="font-semibold mb-2">Inputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Published JD</li>
<li>Sourcing channels active</li>
<li>ATS intake forms</li>
          </ul>
        </div>
        <div className="rounded-xl2 border border-ink-200 p-5 md:col-span-2">
          <h2 className="font-semibold mb-2">Outputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Application queue in ATS</li>
<li>Tagged candidates by source</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="space-y-4">
        <h2 id="steps" className="text-xl font-semibold">Exact Steps</h2>
        <ol className="space-y-3">
          <li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">ATS: Collect applications and alert HR</span><div className="text-ink-700 mt-1">Daily digest or instant alerts.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HR: Review applications</span><div className="text-ink-700 mt-1">Use basic requirement rubric.</div><div className="text-sm mt-2 text-ink-600">Decision: <strong>Meets basic requirements?</strong></div><div className="text-sm text-ink-600">If No: No → ATS sends rejection email.</div><div className="text-sm text-ink-600">If Yes: Yes → Proceed to phone screen.</div></li>
        </ol>
      </section>

      <section id="templates" aria-labelledby="templates-title" className="space-y-3">
        <h2 id="templates-title" className="text-xl font-semibold">Templates & Downloads</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li><a href="/templates/hr-review-checklist.md" download>HR Review Checklist</a></li>
<li><a href="/templates/email-reject-basic.md" download>Rejection Email (basic)</a></li>
        </ul>
      </section>

      <section aria-labelledby="auto" className="space-y-3">
        <h2 id="auto" className="text-xl font-semibold">ATS Automations</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Auto-rejection email for non-qualifying profiles.</li>
<li>Source tagging for analytics.</li>
        </ul>
      </section>

      <section id="quality" aria-labelledby="quality-title" className="space-y-3">
        <h2 id="quality-title" className="text-xl font-semibold">Quality Gates</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Review in batches to reduce bias.</li>
<li>Hide photos and non-job signals if possible (privacy).</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="space-y-3">
        <h2 id="faq" className="text-xl font-semibold">Mini-FAQ</h2>
        <dl className="space-y-3">
          <div className="rounded-xl2 border border-ink-200 p-4"><dt className="font-medium">What’s a pass-through rate?</dt><dd className="text-ink-700 mt-1">% of candidates who advance from one stage to the next. Track it weekly.</dd></div>
        </dl>
      </section>

      <nav className="pt-6 border-t border-ink-200 flex justify-between">
        <Link href="/phases" className="text-ink-700">← All phases</Link>
        <Link href="/phases/phone-screen" className="text-ink-900 font-medium">Next phase →</Link>
      </nav>

     <Script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Attract & Collect",
      "description": "Open the funnel, collect applications and triage efficiently and fairly."
    })
  }}
/>

    </div>
  )
}
