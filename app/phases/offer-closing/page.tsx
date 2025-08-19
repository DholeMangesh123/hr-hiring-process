import React from "react";
import Link from "next/link";
import Script from "next/script";
export const metadata = {
  title: "Offer & Closing – Hiring Process",
  description: "Craft a compelling, fair offer and close decisively."
}

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Offer & Closing</h1>
        <p className="text-ink-600">Craft a compelling, fair offer and close decisively.</p>
      </header>

      <section aria-labelledby="io" className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl2 border border-ink-200 p-5">
          <h2 className="font-semibold mb-2">Inputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Compensation bands & approvals</li>
<li>Offer letter template</li>
<li>Background/contingencies</li>
          </ul>
        </div>
        <div className="rounded-xl2 border border-ink-200 p-5 md:col-span-2">
          <h2 className="font-semibold mb-2">Outputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Signed offer</li>
<li>Pre-boarding tasks started</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="space-y-4">
        <h2 id="steps" className="text-xl font-semibold">Exact Steps</h2>
        <ol className="space-y-3">
          <li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HR: Prepare and email offer letter</span><div className="text-ink-700 mt-1">Include expiry date and next steps.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">Candidate Decision</span><div className="text-ink-700 mt-1">HR follows up if needed.</div><div className="text-sm mt-2 text-ink-600">Decision: <strong>Accepts?</strong></div><div className="text-sm text-ink-600">If No: No → HR follow-up (email/call) to answer questions; Second decision: accepts now? If No, return to review candidates. If Yes, proceed.</div><div className="text-sm text-ink-600">If Yes: Yes → Proceed to Onboarding.</div></li>
        </ol>
      </section>

      <section id="templates" aria-labelledby="templates-title" className="space-y-3">
        <h2 id="templates-title" className="text-xl font-semibold">Templates & Downloads</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li><a href="/templates/offer-checklist.md" download>Offer Checklist</a></li>
<li><a href="/templates/offer-letter-outline.md" download>Offer Letter Outline</a></li>
<li><a href="/templates/email-offer-followup.md" download>Follow-up Email</a></li>
        </ul>
      </section>

      <section aria-labelledby="auto" className="space-y-3">
        <h2 id="auto" className="text-xl font-semibold">ATS Automations</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Offer sent via ATS with e-signature.</li>
<li>Decline reasons captured for learning.</li>
        </ul>
      </section>

      <section id="quality" aria-labelledby="quality-title" className="space-y-3">
        <h2 id="quality-title" className="text-xl font-semibold">Quality Gates</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Approvals in place before sending.</li>
<li>Equity/benefits clear and compliant.</li>
<li>Expiry (typically 5–7 days).</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="space-y-3">
        <h2 id="faq" className="text-xl font-semibold">Mini-FAQ</h2>
        <dl className="space-y-3">
          <div className="rounded-xl2 border border-ink-200 p-4"><dt className="font-medium">What if comp is outside band?</dt><dd className="text-ink-700 mt-1">Escalate to People Ops leadership; document justification.</dd></div>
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
      "name": "Offer & Closing",
      "description": "Craft a compelling, fair offer and close decisively."
    })
  }}
/>

    </div>
  )
}
