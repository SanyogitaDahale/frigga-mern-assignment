import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import StatusBadge from "../components/StatusBadge";
import { STATUS_LABELS } from "../labels";

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    const suffix = params.toString() ? `?${params}` : "";
    api(`/api/companies${suffix}`)
      .then((data) => setCompanies(data.companies))
      .catch(setError);
  }, [status, q]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl">Companies</h1>
          <p className="text-stone-600">Roles you are researching, applying to, or interviewing for.</p>
        </div>
        <Link className="btn-primary" to="/companies/new">
          Add company
        </Link>
      </div>
      <div className="flex flex-wrap gap-3">
        <input
          className="max-w-xs"
          placeholder="Search name or role"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select className="max-w-xs" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <ErrorBox error={error} />
      {companies.length === 0 ? (
        <div className="card text-stone-600">No companies yet. Add the first role you are targeting.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {companies.map((c) => (
            <Link key={c._id} to={`/companies/${c._id}`} className="card hover:border-moss">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl">{c.name}</h2>
                  <p className="text-sm text-stone-600">{c.role}</p>
                </div>
                <StatusBadge status={c.status} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
