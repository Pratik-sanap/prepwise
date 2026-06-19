"use client";

import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { FormEvent, useState } from "react";
import { db } from "@/lib/firebase";

export default function StudyForm() {
  const [subject, setSubject] = useState("");
  const [topics, setTopics] = useState("");
  const [examDate, setExamDate] = useState("");
  const [generatedPlan, setGeneratedPlan] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setGeneratedPlan("");

    if (!subject.trim() || !topics.trim() || !examDate) {
      setMessage("Please fill in subject, topics, and exam date.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          subject,
          topics,
          examDate
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not generate study plan.");
      }

      const plan = data.plan as string;
      setGeneratedPlan(plan);

      await addDoc(collection(db, "studyPlans"), {
        subject,
        topics,
        examDate,
        plan,
        createdAt: serverTimestamp()
      });

      setMessage("Study plan generated and saved successfully.");
    } catch (error) {
      console.error(error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      setMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="rounded-lg bg-white p-5 shadow-sm sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="subject"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Subject
          </label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Mathematics"
            required
          />
        </div>

        <div>
          <label
            htmlFor="topics"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Topics
          </label>
          <textarea
            id="topics"
            value={topics}
            onChange={(event) => setTopics(event.target.value)}
            className="min-h-32 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Algebra, Geometry, Calculus"
            required
          />
        </div>

        <div>
          <label
            htmlFor="examDate"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Exam Date
          </label>
          <input
            id="examDate"
            type="date"
            value={examDate}
            onChange={(event) => setExamDate(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {isLoading ? "Generating..." : "Generate Study Plan"}
        </button>
      </form>

      {message && (
        <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
          {message}
        </div>
      )}

      {generatedPlan && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5">
          <h2 className="mb-3 text-xl font-bold text-slate-950">
            Your Study Plan
          </h2>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-6 text-slate-700">
            {generatedPlan}
          </pre>
        </div>
      )}
    </section>
  );
}
