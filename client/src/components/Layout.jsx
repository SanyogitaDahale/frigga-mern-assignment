import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/companies", label: "Companies" },
  { to: "/questions", label: "Practice" },
];

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#f7f7f5] lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-slate-200 bg-white px-5 py-5 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
        <div>
          <p className="font-serif text-2xl leading-none text-slate-900">PrepLog<span className="text-pink-500">.</span></p>
          <p className="mt-1.5 text-xs text-slate-500">Interview prep journal</p>
        </div>
        <nav className="mt-7 flex gap-1.5 overflow-x-auto lg:flex-col">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive ? "bg-blue-50 font-medium text-blue-800" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:mt-auto lg:block">
          <div className="mb-3 h-px bg-slate-100" />
          <div className="rounded-xl border border-slate-200 p-3.5">
            <p className="truncate text-sm font-semibold text-slate-800">{user?.name}</p>
            <p className="mt-0.5 truncate text-xs text-slate-500">{user?.email}</p>
            <button className="btn-ghost mt-3 w-full" onClick={logout}>Sign out</button>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8 xl:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between border-b border-slate-200 px-1 pb-4 lg:hidden">
            <div>
              <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
              <p className="text-xs text-slate-500">Your prep space</p>
            </div>
            <button className="btn-ghost" onClick={logout}>
              Sign out
            </button>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
