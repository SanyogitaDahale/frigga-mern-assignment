import { useState } from "react";
import { useAuth } from "../AuthContext";
import ErrorBox from "../components/ErrorBox";

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl items-center px-4 py-10">
      <div className="grid w-full gap-10 lg:grid-cols-2">
        <div>
          <p className="font-serif text-5xl leading-tight">Keep interview prep in one place.</p>
          <p className="mt-4 max-w-md text-stone-600">
            Track companies, log the questions you practiced, score yourself honestly, and never miss a
            follow-up.
          </p>
        </div>
        <form className="card space-y-4" onSubmit={onSubmit}>
          <div className="flex gap-2 rounded-lg bg-paper p-1">
            {["login", "register"].map((item) => (
              <button
                key={item}
                type="button"
                className={`flex-1 rounded-md py-2 text-sm capitalize ${
                  mode === item ? "bg-white shadow-sm" : ""
                }`}
                onClick={() => setMode(item)}
              >
                {item === "login" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>
          {mode === "register" && (
            <label className="block text-sm">
              Name
              <input
                className="mt-1"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                required
              />
            </label>
          )}
          <label className="block text-sm">
            Email
            <input
              className="mt-1"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              required
            />
          </label>
          <label className="block text-sm">
            Password
            <input
              className="mt-1"
              type="password"
              minLength={8}
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              required
            />
          </label>
          <ErrorBox error={error} />
          <button className="btn-primary w-full" disabled={busy}>
            {busy ? "Working…" : mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}
