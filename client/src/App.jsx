import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Companies from "./pages/Companies";
import CompanyForm from "./pages/CompanyForm";
import CompanyDetail from "./pages/CompanyDetail";
import Questions from "./pages/Questions";
import QuestionForm from "./pages/QuestionForm";

function Protected({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <p className="p-8 text-stone-600">Loading…</p>;
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

function PublicOnly({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <p className="p-8 text-stone-600">Loading…</p>;
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <PublicOnly>
            <AuthPage />
          </PublicOnly>
        }
      />
      <Route
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/new" element={<CompanyForm />} />
        <Route path="/companies/:id" element={<CompanyDetail />} />
        <Route path="/companies/:id/edit" element={<CompanyForm />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/questions/new" element={<QuestionForm />} />
        <Route path="/questions/:id/edit" element={<QuestionForm />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
