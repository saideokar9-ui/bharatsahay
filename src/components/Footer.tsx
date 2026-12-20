export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-8 text-center text-xs text-slate-500">
      <div className="mx-auto max-w-5xl px-4 space-y-3">
        <p className="font-medium text-slate-700">MahaSahay — Maharashtra Subsidy &amp; Checklist Hub</p>
        <p>
          Indicative estimates only. Verify final eligibility, subsidy amounts, and deadlines on official government portals.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2 text-slate-600">
          <a href="https://examresizer.saideokar9.workers.dev" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 font-medium">
            ExamSnap (Photo &amp; Signature Resizer)
          </a>
          <a href="https://pagemint-bay.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 font-medium">
            PageMint (PDF Tools)
          </a>
          <a href="https://calculatorin.in" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 font-medium">
            CalculatorIn
          </a>
        </div>
      </div>
    </footer>
  );
}
