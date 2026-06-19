"use client";

import { collection, getDocs, orderBy, query } from "firebase/firestore";
import Link from "next/link";
import { useEffect, useState } from "react";
import PlanCard, { StudyPlan } from "@/components/PlanCard";
import { db } from "@/lib/firebase";

export default function SavedPlansPage() {
  const [plans, setPlans] = useState<StudyPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlans() {
      try {
        const plansQuery = query(
          collection(db, "studyPlans"),
          orderBy("createdAt", "desc")
        );
        const snapshot = await getDocs(plansQuery);

        const savedPlans = snapshot.docs.map((doc) => {
          const data = doc.data();

          return {
            id: doc.id,
            subject: String(data.subject ?? ""),
            topics: String(data.topics ?? ""),
            examDate: String(data.examDate ?? ""),
            plan: String(data.plan ?? "")
          };
        });

        setPlans(savedPlans);
      } catch (err) {
        console.error(err);
        setError("Could not load saved plans. Check your Firebase setup.");
      } finally {
        setIsLoading(false);
      }
    }

    loadPlans();
  }, []);

  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-950">Saved Plans</h1>
            <p className="mt-2 text-slate-600">
              Review study plans saved in Firestore.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            Create a plan
          </Link>
        </header>

        {isLoading && (
          <div className="rounded-lg bg-white p-6 text-slate-600 shadow-sm">
            Loading saved plans...
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {!isLoading && !error && plans.length === 0 && (
          <div className="rounded-lg bg-white p-6 text-slate-600 shadow-sm">
            No saved plans yet.
          </div>
        )}

        <div className="space-y-4">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </main>
  );
}
