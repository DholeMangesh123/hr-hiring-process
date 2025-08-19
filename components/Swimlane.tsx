"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

type Step = {
  id: string;
  lane: "HM"|"HR"|"ATS";
  title: string;
  detail?: string;
  decision?: string;
  yes?: string;
  no?: string;
}

const steps: Step[] = [
  { id:"1", lane:"HM", title:"Identify hiring need & create JD", detail:"HM drafts outcomes & success metrics."},
  { id:"2", lane:"HR", title:"Upload JD to ATS", detail:"Activate posting channels."},
  { id:"3", lane:"ATS", title:"Post opening", detail:"Careers site, job boards, social."},

  { id:"4", lane:"ATS", title:"Collect applications", detail:"Alerts to HR."},
  { id:"5", lane:"HR", title:"Review applications", decision:"Meets basic requirements?", no:"ATS sends rejection", yes:"Proceed"},

  { id:"6", lane:"HR", title:"Phone screen", decision:"Meets job requirements?", no:"ATS sends rejection", yes:"Proceed"},

  { id:"7", lane:"HR", title:"Schedule interviews", detail:"Invite HM + panel."},
  { id:"8", lane:"ATS", title:"Assign role-specific questions", detail:"Scorecards visible in ATS."},

  { id:"9", lane:"HR", title:"Review notes & determine best fit", decision:"Right fit?", no:"ATS sends rejection", yes:"Proceed"},

  { id:"10", lane:"HR", title:"Offer letter", detail:"Email via ATS."},
  { id:"11", lane:"HR", title:"Candidate decision", decision:"Accepts?", no:"Follow-up; accepts now? If no → loop to review candidates", yes:"Proceed"},

  { id:"12", lane:"HR", title:"Onboarding", detail:"Accounts, paperwork, first-week plan."},
  { id:"13", lane:"ATS", title:"Thank-you email", detail:"Close requisition."}
];

export function Swimlane(){
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(()=>{
    const el = containerRef.current;
    if(!el) return;
    const cards = Array.from(el.querySelectorAll("[data-step-id]"));
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) setActive((e.target as HTMLElement).dataset.stepId || null);
      });
    }, { root: el, threshold: 0.6 });
    cards.forEach(c=>io.observe(c));
    return ()=>io.disconnect();
  },[]);

  const lanes: ("HM"|"HR"|"ATS")[] = ["HM","HR","ATS"];

  return (
    <div className="border border-ink-200 rounded-xl2 overflow-hidden">
      <div className="grid grid-cols-3 bg-ink-50 text-sm font-medium">
        {lanes.map(l => <div key={l} className="px-3 py-2 border-r last:border-r-0 border-ink-200">{l}</div>)}
      </div>
      <div ref={containerRef} className="max-h-[420px] overflow-y-auto divide-y divide-ink-100">
        {steps.map((s,i)=> (
          <div key={s.id} className="grid grid-cols-3">
            {lanes.map(l => (
              <div key={l} className={clsx("p-3 border-r last:border-r-0 border-ink-100", l===s.lane ? "bg-white" : "bg-ink-50")}>
                {l===s.lane ? (
                  <div data-step-id={s.id} className={clsx("rounded-xl2 border p-3 shadow-soft transition",
                    active===s.id ? "border-accent-500" : "border-ink-200"
                  )}>
                    <div className="font-medium">{i+1}. {s.title}</div>
                    {s.detail ? <div className="text-sm text-ink-700 mt-1">{s.detail}</div> : null}
                    {s.decision ? (
                      <div className="text-sm text-ink-700 mt-2">
                        <span className="font-semibold">Decision:</span> {s.decision}
                        <div className="text-ink-600">Yes → {s.yes}</div>
                        <div className="text-ink-600">No → {s.no}</div>
                      </div>
                    ) : null}
                  </div>
                ) : <div className="h-full" aria-hidden="true"></div>}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="px-3 py-2 text-sm text-ink-600 bg-ink-50">
        Tip: Scroll. The card in view is highlighted. Decisions and automations are shown inline.
      </div>
    </div>
  )
}
