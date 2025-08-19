import React from "react";
import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Define & Authorize – Hiring Process",
  description: "Clarify the hiring need and authorise a JD that focuses on outcomes."
}

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Define & Authorize</h1>
        <p className="text-ink-600">Clarify the hiring need and authorise a JD that focuses on outcomes.</p>
      </header>

      <section aria-labelledby="io" className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl2 border border-ink-200 p-5">
          <h2 className="font-semibold mb-2">Inputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Business need, goals, success metrics</li>
<li>Budget & salary band</li>
<li>Hiring timeline</li>
<li>Job description owner</li>
          </ul>
        </div>
        <div className="rounded-xl2 border border-ink-200 p-5 md:col-span-2">
          <h2 className="font-semibold mb-2">Outputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Approved JD</li>
<li>Defined interview loop & decision owner</li>
<li>Posting plan</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="space-y-4">
        <h2 id="steps" className="text-xl font-semibold">Exact Steps</h2>
        <ol className="space-y-3">
          <li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HM: Identify hiring need & outcomes</span><div className="text-ink-700 mt-1">Draft must-haves vs nice-to-haves and success metrics.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HM: Create Job Description (JD)</span><div className="text-ink-700 mt-1">Write clear outcomes, competencies, reporting, compensation band.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HR: Upload JD to ATS</span><div className="text-ink-700 mt-1">Ensure posting channels are selected.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">ATS: Post to careers site, job boards & social</span><div className="text-ink-700 mt-1">Activation within 24h.</div></li>
        </ol>
      </section>

      <section id="templates" aria-labelledby="templates-title" className="space-y-3">
        <h2 id="templates-title" className="text-xl font-semibold">Templates & Downloads</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li><a href="/templates/jd-checklist.md" download>JD Template</a></li>
        </ul>
      </section>

      <section aria-labelledby="auto" className="space-y-3">
        <h2 id="auto" className="text-xl font-semibold">ATS Automations</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Automated posting to careers site & boards once JD is approved.</li>
        </ul>
      </section>

      <section id="quality" aria-labelledby="quality-title" className="space-y-3">
        <h2 id="quality-title" className="text-xl font-semibold">Quality Gates</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>JD uses inclusive language (bias check).</li>
<li>Salary band visible/approved.</li>
<li>Interview loop defined before posting.</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="space-y-3">
        <h2 id="faq" className="text-xl font-semibold">Mini-FAQ</h2>
        <dl className="space-y-3">
          <div className="rounded-xl2 border border-ink-200 p-4"><dt className="font-medium">How detailed should the JD be?</dt><dd className="text-ink-700 mt-1">One page is ideal—focus on outcomes and impact, link detailed responsibilities.</dd></div>
        </dl>
      </section>

      <nav className="pt-6 border-t border-ink-200 flex justify-between">
        <Link href="/phases" className="text-ink-700">← All phases</Link>
        <Link href="/phases/attract-collect" className="text-ink-900 font-medium">Next phase →</Link>
      </nav>

      <Script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Define & Authorize",
      "description": "Clarify the hiring need and authorise a JD that focuses on outcomes."
    })
  }}
/>

    </div>
  )
}
