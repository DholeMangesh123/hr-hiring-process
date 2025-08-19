import React from "react";
import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Interview & Assess – Hiring Process",
  description: "Run structured interviews, capture evidence, and decide best fit."
}

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Interview & Assess</h1>
        <p className="text-ink-600">Run structured interviews, capture evidence, and decide best fit.</p>
      </header>

      <section aria-labelledby="io" className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl2 border border-ink-200 p-5">
          <h2 className="font-semibold mb-2">Inputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Scorecards with anchored rubrics</li>
<li>Interview kits</li>
<li>ATS feedback forms</li>
          </ul>
        </div>
        <div className="rounded-xl2 border border-ink-200 p-5 md:col-span-2">
          <h2 className="font-semibold mb-2">Outputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Complete notes and scores in ATS</li>
<li>Shortlist ranked by evidence</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="space-y-4">
        <h2 id="steps" className="text-xl font-semibold">Exact Steps</h2>
        <ol className="space-y-3">
          <li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">Interviewers: Record notes and impressions via ATS</span><div className="text-ink-700 mt-1">Do it during/after each interview.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HR: Review top candidates & notes to determine best fit</span><div className="text-ink-700 mt-1">Run debrief.</div><div className="text-sm mt-2 text-ink-600">Decision: <strong>Right fit?</strong></div><div className="text-sm text-ink-600">If No: No → ATS sends rejection email.</div><div className="text-sm text-ink-600">If Yes: Yes → Proceed to Offer.</div></li>
        </ol>
      </section>

      <section id="templates" aria-labelledby="templates-title" className="space-y-3">
        <h2 id="templates-title" className="text-xl font-semibold">Templates & Downloads</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li><a href="/templates/interview-kit.md" download>Interview Kit</a></li>
<li><a href="/templates/scorecard-template.md" download>Scorecard (template)</a></li>
<li><a href="/templates/email-reject-post-interview.md" download>Rejection Email (post-interview)</a></li>
        </ul>
      </section>

      <section aria-labelledby="auto" className="space-y-3">
        <h2 id="auto" className="text-xl font-semibold">ATS Automations</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>24h feedback reminders.</li>
<li>Auto-rejection templates queued for non-selected.</li>
        </ul>
      </section>

      <section id="quality" aria-labelledby="quality-title" className="space-y-3">
        <h2 id="quality-title" className="text-xl font-semibold">Quality Gates</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Bias checks: compare evidence, not vibes.</li>
<li>SLA: feedback within 24h.</li>
<li>Fairness review if scores diverge widely.</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="space-y-3">
        <h2 id="faq" className="text-xl font-semibold">Mini-FAQ</h2>
        <dl className="space-y-3">
          <div className="rounded-xl2 border border-ink-200 p-4"><dt className="font-medium">How fast should we decide?</dt><dd className="text-ink-700 mt-1">Aim for same-day debrief. Delays reduce acceptance rates.</dd></div>
        </dl>
      </section>

      <nav className="pt-6 border-t border-ink-200 flex justify-between">
        <Link href="/phases" className="text-ink-700">← All phases</Link>
        <Link href="/phases/offer-closing" className="text-ink-900 font-medium">Next phase →</Link>
      </nav>

      <Script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Interview & Assess",
      "description": "Run structured interviews, capture evidence, and decide best fit."
    })
  }}
/>

    </div>
  )
}
