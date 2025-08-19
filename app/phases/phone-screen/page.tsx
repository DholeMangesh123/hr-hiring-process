import React from "react";
import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Phone Screen – Hiring Process",
  description: "Validate motivation, experience, and logistics before investing interview time."
}

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Phone Screen</h1>
        <p className="text-ink-600">Validate motivation, experience, and logistics before investing interview time.</p>
      </header>

      <section aria-labelledby="io" className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl2 border border-ink-200 p-5">
          <h2 className="font-semibold mb-2">Inputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Top candidates from ATS triage</li>
<li>Phone screen script</li>
<li>Calendar availability</li>
          </ul>
        </div>
        <div className="rounded-xl2 border border-ink-200 p-5 md:col-span-2">
          <h2 className="font-semibold mb-2">Outputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Phone screen notes in ATS</li>
<li>Pass/hold decision</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="space-y-4">
        <h2 id="steps" className="text-xl font-semibold">Exact Steps</h2>
        <ol className="space-y-3">
          <li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HR: Conduct phone screen</span><div className="text-ink-700 mt-1">Use script & rubric.</div><div className="text-sm mt-2 text-ink-600">Decision: <strong>Meets job requirements?</strong></div><div className="text-sm text-ink-600">If No: No → ATS sends rejection email.</div><div className="text-sm text-ink-600">If Yes: Yes → Proceed to schedule interviews.</div></li>
        </ol>
      </section>

      <section id="templates" aria-labelledby="templates-title" className="space-y-3">
        <h2 id="templates-title" className="text-xl font-semibold">Templates & Downloads</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li><a href="/templates/phone-screen-script.md" download>Phone Screen Script</a></li>
<li><a href="/templates/email-reject-after-screen.md" download>Rejection Email (after screen)</a></li>
        </ul>
      </section>

      <section aria-labelledby="auto" className="space-y-3">
        <h2 id="auto" className="text-xl font-semibold">ATS Automations</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Auto-rejection after screen when 'No' is selected.</li>
<li>Reminder to complete notes.</li>
        </ul>
      </section>

      <section id="quality" aria-labelledby="quality-title" className="space-y-3">
        <h2 id="quality-title" className="text-xl font-semibold">Quality Gates</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Consistency across calls—ask the same core questions.</li>
<li>Notes saved in ATS same day.</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="space-y-3">
        <h2 id="faq" className="text-xl font-semibold">Mini-FAQ</h2>
        <dl className="space-y-3">
          <div className="rounded-xl2 border border-ink-200 p-4"><dt className="font-medium">What if I’m unsure?</dt><dd className="text-ink-700 mt-1">Mark as 'Hold' and discuss with HM in daily sync.</dd></div>
        </dl>
      </section>

      <nav className="pt-6 border-t border-ink-200 flex justify-between">
        <Link href="/phases" className="text-ink-700">← All phases</Link>
        <Link href="/phases/schedule-interviews" className="text-ink-900 font-medium">Next phase →</Link>
      </nav>

     <Script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Phone Screen",
      "description":
        "Validate motivation, experience, and logistics before investing interview time."
    })
  }}
/>

    </div>
  )
}
