import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import StatusBadge from "../components/StatusBadge";
import { CATEGORY_LABELS, formatDate } from "../labels";

export default function CompanyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api(`/api/companies/${id}`)
      .then(setData)
      .catch(setError);
  }, [id]);

  async function remove() {
    if (!window.confirm("Remove this company? Linked questions stay, without the company.")) return;
    await api(`/api/companies/${id}`, { method: "DELETE" });
    navigate("/companies");
  }

  if (error) return <ErrorBox error={error} />;
  if (!data) return <p className="text-stone-600">Loading…</p>;

  const { company, questions } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-stone-600">
            <Link to="/companies" className="hover:underline">
              Companies
            </Link>
          </p>
          <h1 className="font-serif text-4xl">{company.name}</h1>
          <p className="text-stone-600">{company.role}</p>
        </div>
        <div className="flex gap-2">
          <Link className="btn-ghost" to={`/companies/${id}/edit`}>
            Edit
          </Link>
          <button className="btn-ghost" onClick={remove}>
            Delete
          </button>
        </div>
      </div>
      <div className="card space-y-3 text-sm">
        <StatusBadge status={company.status} />
        <p>Interview: {formatDate(company.interviewDate)}</p>
        <p>Follow-up: {formatDate(company.followUpDate)}</p>
        {company.notes && <p className="whitespace-pre-wrap text-stone-700">{company.notes}</p>}
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-serif text-2xl">Practiced questions</h2>
          <Link className="btn-primary" to={`/questions/new?company=${id}`}>
            Add question
          </Link>
        </div>
        {questions.length === 0 ? (
          <div className="card text-stone-600">No questions linked to this company yet.</div>
        ) : (
          <ul className="space-y-3">
            {questions.map((q) => (
              <li key={q._id} className="card">
                <Link className="font-medium hover:underline" to={`/questions/${q._id}/edit`}>
                  {q.prompt}
                </Link>
                <p className="text-sm text-stone-600">
                  {CATEGORY_LABELS[q.category]} · {formatDate(q.practicedAt)}
                  {q.score ? ` · ${q.score}/5` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
