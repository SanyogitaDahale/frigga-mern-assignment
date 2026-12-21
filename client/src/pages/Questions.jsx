import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import { CATEGORY_LABELS, formatDate } from "../labels";

export default function Questions() {
  const [questions, setQuestions] = useState([]);
  const [category, setCategory] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const suffix = category ? `?category=${category}` : "";
    api(`/api/questions${suffix}`)
      .then((data) => setQuestions(data.questions))
      .catch(setError);
  }, [category]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl">Practice log</h1>
          <p className="text-stone-600">Questions, answers, and honest scores.</p>
        </div>
        <Link className="btn-primary" to="/questions/new">
          Log a question
        </Link>
      </div>
      <select className="max-w-xs" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ErrorBox error={error} />
      {questions.length === 0 ? (
        <div className="card text-stone-600">No practice entries yet.</div>
      ) : (
        <ul className="space-y-3">
          {questions.map((q) => (
            <li key={q._id} className="card">
              <Link className="font-medium hover:underline" to={`/questions/${q._id}/edit`}>
                {q.prompt}
              </Link>
              <p className="text-sm text-stone-600">
                {CATEGORY_LABELS[q.category]}
                {q.company ? ` · ${q.company.name}` : ""} · {formatDate(q.practicedAt)}
                {q.score ? ` · ${q.score}/5` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
