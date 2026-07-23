import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Navigation</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Budget Control</h2>
          </div>
          <nav className="space-y-3 text-slate-700">
            <Link className="block rounded-2xl px-4 py-3 transition hover:bg-slate-50" to="/dashboard">
              Dashboard
            </Link>
            <Link className="block rounded-2xl px-4 py-3 transition hover:bg-slate-50" to="/expenses">
              Expenses
            </Link>
          </nav>
        </aside>

        <main className="space-y-6">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default AdminLayout;
