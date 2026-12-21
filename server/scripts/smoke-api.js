/**
 * Smoke-tests the running API against a live MongoDB.
 * Usage: node scripts/smoke-api.js
 */
const base = process.env.API_URL || "http://localhost:5000";

async function req(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`${method} ${path} -> ${res.status} ${data.message || ""}`);
  }
  return data;
}

const email = `smoke.${Date.now()}@example.com`;

const health = await req("/api/health");
if (!health.ok) throw new Error("health check failed");

try {
  await req("/api/auth/register", {
    method: "POST",
    body: { name: "A", email: "bad", password: "short" },
  });
  throw new Error("expected validation error");
} catch (err) {
  if (!String(err.message).includes("400")) throw err;
}

const { token, user } = await req("/api/auth/register", {
  method: "POST",
  body: { name: "Smoke Tester", email, password: "password123" },
});
if (!token || !user.email) throw new Error("register failed");

const company = await req("/api/companies", {
  method: "POST",
  token,
  body: {
    name: "Northwind Labs",
    role: "Frontend Engineer",
    status: "interviewing",
    followUpDate: new Date(Date.now() + 3 * 86400000).toISOString(),
  },
});

const question = await req("/api/questions", {
  method: "POST",
  token,
  body: {
    company: company.company._id,
    category: "behavioral",
    prompt: "Tell me about a time you disagreed with a teammate.",
    answer: "STAR notes go here.",
    score: 3,
  },
});

const dash = await req("/api/dashboard", { token });
if (dash.totals.companies < 1 || dash.totals.questions < 1) {
  throw new Error("dashboard did not reflect created records");
}

await req(`/api/questions/${question.question._id}`, { method: "DELETE", token });
await req(`/api/companies/${company.company._id}`, { method: "DELETE", token });

console.log("API smoke tests passed.");
