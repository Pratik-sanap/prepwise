import Link from "next/link";
import StudyForm from "@/components/StudyForm";

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">
              PrepWise AI
            </h1>
            <p className="mt-2 text-slate-600">
              Generate personalized study plans using AI.
            </p>
          </div>

          <Link
            href="/plans"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            View saved plans
          </Link>
        </header>

        <StudyForm />
      </div>
    </main>
  );
}
