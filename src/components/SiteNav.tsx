import Link from "next/link";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-slate-900 hover:text-blue-700"
        >
          BharatSahay
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
          <Link href="/" className="hover:text-blue-700">
            All Schemes
          </Link>
          <Link href="/eligibility" className="hover:text-blue-700">
            Eligibility Quiz
          </Link>
          <Link href="/checklist" className="hover:text-blue-700">
            Saved &amp; Checklist
          </Link>
          <Link href="/state/maharashtra" className="hidden hover:text-blue-700 sm:inline">
            Maharashtra
          </Link>
        </nav>
      </div>
    </header>
  );
}
