import type { Metadata } from "next";
import Link from "next/link";
import { ChecklistHub } from "@/components/ChecklistHub";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Saved Schemes & Document Checklist | BharatSahay",
  description:
    "Bookmark Indian government schemes in your browser and prepare applications with a printable document checklist.",
  alternates: {
    canonical: "https://bharatsahay.vercel.app/checklist",
  },
};

export default function ChecklistPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-6 text-sm text-slate-600 print:hidden">
        <Link href="/" className="hover:text-blue-700 hover:underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-slate-900">Saved Schemes & Checklist</span>
      </nav>

      <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Saved Schemes & Printable Document Checklist
        </h1>
        <p className="mt-2 text-slate-600">
          Save schemes you want to apply for and track essential documents locally in your browser
          — no account required.
        </p>
      </header>

      <ChecklistHub />
    </main>
  );
}
