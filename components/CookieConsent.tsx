"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";

export function CookieConsent(){
  const [visible, setVisible] = useState(false);
  useEffect(()=>{
    const stored = localStorage.getItem("cookie-consent");
    if(!stored) setVisible(true);
  },[]);
  if(!visible) return null;
  return (
    <div role="dialog" aria-live="polite" aria-label="Cookie consent" className={clsx("fixed bottom-4 inset-x-0")}>
      <div className="mx-auto max-w-3xl rounded-xl2 bg-white shadow-soft border border-ink-200 px-4 py-3 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <p className="text-sm text-ink-700">We use cookies for analytics. By clicking Accept, you consent to our use of cookies.</p>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 rounded-xl2 border" onClick={()=>{localStorage.setItem("cookie-consent","declined"); setVisible(false)}}>Decline</button>
          <button className="px-3 py-1.5 rounded-xl2 bg-ink-900 text-white" onClick={()=>{localStorage.setItem("cookie-consent","accepted"); setVisible(false)}}>Accept</button>
        </div>
      </div>
    </div>
  )
}
