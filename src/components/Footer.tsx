import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-10 text-sm text-slate-600 print:hidden">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-base font-bold text-slate-900">BharatSahay</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Indicative estimates only. Verify final eligibility, subsidy amounts, and deadlines
              on official government portals.
            </p>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Tools</p>
            <ul className="mt-2 space-y-1.5 text-xs">
              <li>
                <Link href="/" className="hover:text-blue-700 hover:underline">
                  Browse All Schemes
                </Link>
              </li>
              <li>
                <Link href="/eligibility" className="hover:text-blue-700 hover:underline">
                  4-Step Eligibility Checker
                </Link>
              </li>
              <li>
                <Link href="/checklist" className="hover:text-blue-700 hover:underline">
                  Saved Schemes &amp; Document Checklist
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Popular States</p>
            <ul className="mt-2 space-y-1.5 text-xs">
              <li>
                <Link href="/state/maharashtra" className="hover:text-blue-700 hover:underline">
                  Maharashtra Schemes
                </Link>
              </li>
              <li>
                <Link href="/state/uttar-pradesh" className="hover:text-blue-700 hover:underline">
                  Uttar Pradesh Schemes
                </Link>
              </li>
              <li>
                <Link href="/state/karnataka" className="hover:text-blue-700 hover:underline">
                  Karnataka Schemes
                </Link>
              </li>
              <li>
                <Link href="/state/gujarat" className="hover:text-blue-700 hover:underline">
                  Gujarat Schemes
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} BharatSahay — Government Scheme Discovery Hub
        </p>
      </div>
    </footer>
  );
}

export default Footer;
