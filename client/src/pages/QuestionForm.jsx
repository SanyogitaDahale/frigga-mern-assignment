import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import { CATEGORY_LABELS, toDateInput } from "../labels";

const empty = {
  prompt: "",
  answer: "",
  category: "behavioral",
  company: "",
  score: "",
  practicedAt: toDateInput(new Date()),
};

export default function QuestionForm() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ...empty,
    company: searchParams.get("company") || "",
  });
  const [companies, setCompanies] = useState([]);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/api/companies").then((data) => setCompanies(data.companies)).catch(setError);
  }, []);

  useEffect(() => {
    if (!id) return;
    api(`/api/questions/${id}`)
      .then(({ question }) =>
        setForm({
          prompt: question.prompt,
          answer: question.answer || "",
          category: question.category,
          company: question.company?._id || "",
          score: question.score ?? "",
          practicedAt: toDateInput(question.practicedAt),
        })
      )
      .catch(setError);
  }, [id]);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const body = {
        ...form,
        company: form.company || null,
        score: form.score === "" ? null : Number(form.score),
      };
      if (id) {
        await api(`/api/questions/${id}`, { method: "PUT", body });
      } else {
        await api("/api/questions", { method: "POST", body });
      }
      navigate("/questions");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!id) return;
    if (!window.confirm("Delete this practice entry?")) return;
    await api(`/api/questions/${id}`, { method: "DELETE" });
    navigate("/questions");
  }

  return (
    <form className="mx-auto max-w-2xl space-y-4" onSubmit={onSubmit}>
      <h1 className="font-serif text-4xl">{id ? "Edit question" : "Log a question"}</h1>
      <label className="block text-sm">
        Question
        <textarea
          className="mt-1 min-h-[90px]"
          value={form.prompt}
          onChange={(e) => update("prompt", e.target.value)}
          required
        />
      </label>
      <label className="block text-sm">
        Your answer / talking points
        <textarea className="mt-1" value={form.answer} onChange={(e) => update("answer", e.target.value)} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          Category
          <select className="mt-1" value={form.category} onChange={(e) => update("category", e.target.value)}>
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Company (optional)
          <select className="mt-1" value={form.company} onChange={(e) => update("company", e.target.value)}>
            <option value="">General practice</option>
            {companies.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name} — {c.role}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Self-score
          <select className="mt-1" value={form.score} onChange={(e) => update("score", e.target.value)}>
            <option value="">Not scored</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} / 5
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Practiced on
          <input
            className="mt-1"
            type="date"
            value={form.practicedAt}
            onChange={(e) => update("practicedAt", e.target.value)}
          />
        </label>
      </div>
      <ErrorBox error={error} />
      <div className="flex flex-wrap gap-3">
        <button className="btn-primary" disabled={busy}>
          {busy ? "Saving…" : "Save"}
        </button>
        <Link className="btn-ghost" to="/questions">
          Cancel
        </Link>
        {id && (
          <button type="button" className="btn-ghost" onClick={remove}>
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
