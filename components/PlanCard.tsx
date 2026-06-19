export type StudyPlan = {
  id: string;
  subject: string;
  topics?: string;
  examDate: string;
  plan: string;
};

type PlanCardProps = {
  plan: StudyPlan;
};

export default function PlanCard({ plan }: PlanCardProps) {
  return (
    <article className="rounded-lg bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-950">{plan.subject}</h2>
        <p className="mt-1 text-sm text-slate-600">Exam date: {plan.examDate}</p>
      </div>

      <pre className="whitespace-pre-wrap font-sans text-sm leading-6 text-slate-700">
        {plan.plan}
      </pre>
    </article>
  );
}
