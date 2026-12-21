import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import { STATUS_LABELS, toDateInput } from "../labels";

const empty = {
  name: "",
  role: "",
  status: "researching",
  notes: "",
  interviewDate: "",
  followUpDate: "",
};

export default function CompanyForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    api(`/api/companies/${id}`)
      .then(({ company }) =>
        setForm({
          name: company.name,
          role: company.role,
          status: company.status,
          notes: company.notes || "",
          interviewDate: toDateInput(company.interviewDate),
          followUpDate: toDateInput(company.followUpDate),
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
        interviewDate: form.interviewDate || null,
        followUpDate: form.followUpDate || null,
      };
      if (id) {
        await api(`/api/companies/${id}`, { method: "PUT", body });
        navigate(`/companies/${id}`);
      } else {
        const data = await api("/api/companies", { method: "POST", body });
        navigate(`/companies/${data.company._id}`);
      }
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="mx-auto max-w-2xl space-y-4" onSubmit={onSubmit}>
      <h1 className="font-serif text-4xl">{id ? "Edit company" : "Add company"}</h1>
      <label className="block text-sm">
        Company
        <input className="mt-1" value={form.name} onChange={(e) => update("name", e.target.value)} required />
      </label>
      <label className="block text-sm">
        Role
        <input className="mt-1" value={form.role} onChange={(e) => update("role", e.target.value)} required />
      </label>
      <label className="block text-sm">
        Status
        <select className="mt-1" value={form.status} onChange={(e) => update("status", e.target.value)}>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          Interview date
          <input
            className="mt-1"
            type="date"
            value={form.interviewDate}
            onChange={(e) => update("interviewDate", e.target.value)}
          />
        </label>
        <label className="block text-sm">
          Follow-up date
          <input
            className="mt-1"
            type="date"
            value={form.followUpDate}
            onChange={(e) => update("followUpDate", e.target.value)}
          />
        </label>
      </div>
      <label className="block text-sm">
        Notes
        <textarea className="mt-1" value={form.notes} onChange={(e) => update("notes", e.target.value)} />
      </label>
      <ErrorBox error={error} />
      <div className="flex gap-3">
        <button className="btn-primary" disabled={busy}>
          {busy ? "Saving…" : "Save"}
        </button>
        <Link className="btn-ghost" to={id ? `/companies/${id}` : "/companies"}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
