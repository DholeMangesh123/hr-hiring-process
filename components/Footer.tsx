import Link from "next/link";

export function Footer(){
  return (
    <footer className="border-t border-ink-100 py-8 text-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-3 items-center justify-between">
        <p className="text-ink-600">© {new Date().getFullYear()} People Ops</p>
        <nav className="flex flex-wrap gap-4 text-ink-700">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/dpa">Data Processing Addendum</Link>
          <Link href="/security">Security</Link>
        </nav>
      </div>
    </footer>
  )
}
