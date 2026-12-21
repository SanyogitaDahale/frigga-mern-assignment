import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import StatusBadge from "../components/StatusBadge";
import { CATEGORY_LABELS, formatDate } from "../labels";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api("/api/dashboard").then(setData).catch(setError);
  }, []);

  if (error) return <ErrorBox error={error} />;
  if (!data) return <p className="text-slate-500">Loading dashboard...</p>;

  return (
    <div className="space-y-7">
      <section className="flex flex-wrap items-end justify-between gap-5 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-serif text-4xl">Today&apos;s prep</h1>
          <p className="mt-2 text-sm text-slate-600">Companies, practice, and follow-ups in one view.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="btn-ghost" to="/companies/new">Add company</Link>
          <Link className="btn-primary" to="/questions/new">Log a question</Link>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Companies" value={data.totals.companies} />
        <Stat label="Questions practiced" value={data.totals.questions} />
        <Stat label="Average score" value={data.totals.averageScore ? `${data.totals.averageScore}/5` : "—"} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card">
          <SectionTitle title="Pipeline" />
          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            {Object.entries(data.byStatus).map(([status, count]) => (
              <li key={status} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <StatusBadge status={status} />
                <span className="font-semibold tabular-nums text-slate-700">{count}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <SectionTitle title="Weak spots" />
          {data.weakSpots.length === 0 ? (
            <p className="mt-4 text-sm leading-6 text-slate-500">
              No weak categories yet. Scores of 3 or below will show up here.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {data.weakSpots.map((cat) => (
                <li key={cat} className="flex items-center justify-between rounded-xl bg-pink-50/60 px-3.5 py-3 text-sm">
                  <span className="font-medium text-slate-700">{CATEGORY_LABELS[cat]}</span>
                  <span className="font-semibold text-pink-700">avg {data.byCategory[cat].avg}/5</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="card">
        <SectionTitle title="Follow-ups in the next 14 days" />
        {data.upcomingFollowUps.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">Nothing scheduled. Add a follow-up on a company.</p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100">
            {data.upcomingFollowUps.map((company) => (
              <li key={company._id} className="flex items-center justify-between gap-4 py-3 text-sm">
                <Link className="font-semibold text-slate-800 hover:text-blue-700" to={`/companies/${company._id}`}>
                  {company.name} <span className="font-normal text-slate-500">· {company.role}</span>
                </Link>
                <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-700">
                  {formatDate(company.followUpDate)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <SectionTitle title="Recent practice" />
        {data.recentPractice.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">Log your first question to start a history.</p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100">
            {data.recentPractice.map((question) => (
              <li key={question._id} className="py-3 first:pt-0 last:pb-0">
                <Link className="font-medium text-slate-800 hover:text-blue-700" to={`/questions/${question._id}/edit`}>
                  {question.prompt}
                </Link>
                <p className="mt-1 text-sm text-slate-500">
                  {CATEGORY_LABELS[question.category]}
                  {question.company ? ` · ${question.company.name}` : ""} · {formatDate(question.practicedAt)}
                  {question.score ? ` · ${question.score}/5` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="card">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 font-serif text-3xl text-slate-900">{value}</p>
    </div>
  );
}

function SectionTitle({ title }) {
  return (
    <h2 className="font-serif text-xl text-slate-900">{title}</h2>
  );
}
