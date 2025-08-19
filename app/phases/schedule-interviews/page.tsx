import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Schedule Interviews – Hiring Process",
  description: "Book structured interviews with the right panel and prep everyone."
}

export default function Page() {
  return (
    <div className="px-6 md:px-10 max-w-5xl mx-auto py-12 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Schedule Interviews</h1>
        <p className="text-ink-600">Book structured interviews with the right panel and prep everyone.</p>
      </header>

      <section aria-labelledby="io" className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl2 border border-ink-200 p-5">
          <h2 className="font-semibold mb-2">Inputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Panel list and assigned focus areas</li>
<li>Calendars</li>
<li>Interview kits in ATS</li>
          </ul>
        </div>
        <div className="rounded-xl2 border border-ink-200 p-5 md:col-span-2">
          <h2 className="font-semibold mb-2">Outputs</h2>
          <ul className="list-disc pl-6 space-y-1 text-ink-800">
            <li>Confirmed schedule with buffers</li>
<li>Candidate confirmation email</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="space-y-4">
        <h2 id="steps" className="text-xl font-semibold">Exact Steps</h2>
        <ol className="space-y-3">
          <li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">HR: Schedule interviews</span><div className="text-ink-700 mt-1">Include buffers for overruns and breaks.</div></li>
<li className="rounded-xl2 border border-ink-200 p-4"><span className="font-medium">ATS: Assign role-specific review questions to each interviewer</span><div className="text-ink-700 mt-1">Ensure scorecards are visible.</div></li>
        </ol>
      </section>

      <section id="templates" aria-labelledby="templates-title" className="space-y-3">
        <h2 id="templates-title" className="text-xl font-semibold">Templates & Downloads</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li><a href="/templates/interview-day-checklist.md" download>Interview Day Checklist</a></li>
<li><a href="/templates/email-schedule.md" download>Scheduling Email</a></li>
        </ul>
      </section>

      <section aria-labelledby="auto" className="space-y-3">
        <h2 id="auto" className="text-xl font-semibold">ATS Automations</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>Calendar invites auto-include links to scorecards.</li>
<li>Reminders sent 24h before.</li>
        </ul>
      </section>

      <section id="quality" aria-labelledby="quality-title" className="space-y-3">
        <h2 id="quality-title" className="text-xl font-semibold">Quality Gates</h2>
        <ul className="list-disc pl-6 text-ink-800 space-y-1">
          <li>All interviewers briefed on JD and focus area.</li>
<li>Accessibility needs confirmed with candidate.</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="space-y-3">
        <h2 id="faq" className="text-xl font-semibold">Mini-FAQ</h2>
        <dl className="space-y-3">
          <div className="rounded-xl2 border border-ink-200 p-4"><dt className="font-medium">What if a panelist cancels?</dt><dd className="text-ink-700 mt-1">Reshuffle quickly; avoid changing the candidate's time if possible.</dd></div>
        </dl>
      </section>

      <nav className="pt-6 border-t border-ink-200 flex justify-between">
        <Link href="/phases" className="text-ink-700">← All phases</Link>
        <Link href="/phases/interview-assess" className="text-ink-900 font-medium">Next phase →</Link>
      </nav>

      <Script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Schedule Interviews",
      "description": "Book structured interviews with the right panel and prep everyone."
    })
  }}
/>

    </div>
  )
}
