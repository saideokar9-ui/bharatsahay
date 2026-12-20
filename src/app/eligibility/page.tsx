import type { Metadata } from "next";
import Link from "next/link";
import { EligibilityQuiz } from "@/components/EligibilityQuiz";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Government Scheme Eligibility Checker | BharatSahay",
  description:
    "Check which Central and State government schemes you qualify for in 4 quick steps across 5,680+ verified Indian schemes.",
  alternates: {
    canonical: "https://bharatsahay.vercel.app/eligibility",
  },
};

export default function EligibilityPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-6 text-sm text-slate-600">
        <Link href="/" className="hover:text-blue-700 hover:underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-slate-900">Eligibility Checker</span>
      </nav>

      <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          4-Step Government Scheme Eligibility Checker
        </h1>
        <p className="mt-2 text-slate-600">
          Filter 5,680+ verified Central and State welfare schemes by state, category, government
          level, and keyword to find relevant benefits instantly.
        </p>
      </header>

      <EligibilityQuiz />
    </main>
  );
}
