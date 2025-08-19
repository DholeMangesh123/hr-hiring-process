import React from "react";
import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Onboarding – Hiring Process",
  description: "Make day one seamless and set up the first 90 days for success."
}

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Onboarding</h1>
        <p className="text-ink-600">Make day one seamless and set up the first 90 days for success.</p>
      </header>

      <section aria-labelledby="io" className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl2 border border-ink-200 p-5">
          <h2 className="font-semibold mb-2">Inputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Signed offer</li>
<li>Identity & paperwork</li>
<li>Device & account requests</li>
          </ul>
        </div>
        <div className="rounded-xl2 border border-ink-200 p-5 md:col-span-2">
          <h2 className="font-semibold mb-2">Outputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>New hire in HRIS & IT systems</li>
<li>First-week plan & 30–60–90</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="space-y-4">
        <h2 id="steps" className="text-xl font-semibold">Exact Steps</h2>
        <ol className="space-y-3">
          <li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HR: Add new employee into onboarding process</span><div className="text-ink-700 mt-1">Create accounts, paperwork, schedule intro.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">ATS: Send thank-you email</span><div className="text-ink-700 mt-1">Close requisition and update status.</div></li>
        </ol>
      </section>

      <section id="templates" aria-labelledby="templates-title" className="space-y-3">
        <h2 id="templates-title" className="text-xl font-semibold">Templates & Downloads</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li><a href="/templates/onboarding-day1.md" download>Onboarding Pack (Day 1)</a></li>
<li><a href="/templates/306090.md" download>30–60–90 Plan</a></li>
        </ul>
      </section>

      <section aria-labelledby="auto" className="space-y-3">
        <h2 id="auto" className="text-xl font-semibold">ATS Automations</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Welcome & instructions sent automatically.</li>
<li>Pre-boarding checklist shared.</li>
        </ul>
      </section>

      <section id="quality" aria-labelledby="quality-title" className="space-y-3">
        <h2 id="quality-title" className="text-xl font-semibold">Quality Gates</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Accessibility & equipment ready before Day 1.</li>
<li>Manager intro meeting on Day 1.</li>
<li>Buddy assigned.</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="space-y-3">
        <h2 id="faq" className="text-xl font-semibold">Mini-FAQ</h2>
        <dl className="space-y-3">
          <div className="rounded-xl2 border border-ink-200 p-4"><dt className="font-medium">When do we announce?</dt><dd className="text-ink-700 mt-1">After start date is confirmed and paperwork completed.</dd></div>
        </dl>
      </section>

      <nav className="pt-6 border-t border-ink-200 flex justify-between">
        <Link href="/phases" className="text-ink-700">← All phases</Link>
        <Link href="/phases/onboarding" className="text-ink-900 font-medium">Next phase →</Link>
      </nav>

      <Script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Onboarding",
      "description": "Make day one seamless and set up the first 90 days for success."
    })
  }}
/>

    </div>
  )
}
