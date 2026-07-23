import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("http://localhost:5000/expenses");
        if (!response.ok) throw new Error("Unable to load expenses");
        const data = await response.json();
        setExpenses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadExpenses();
  }, []);

  const totalSpent = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [expenses]
  );
  const expenseCount = expenses.length;
  const categories = useMemo(
    () => [...new Set(expenses.map((item) => item.category || "Other"))].length,
    [expenses]
  );
  const recentExpenses = useMemo(
    () => [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5),
    [expenses]
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-500">Overview</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Budget Dashboard</h1>
              <p className="mt-2 text-slate-600">A quick view of your spending, recent activity, and budget progress.</p>
            </div>
            <Link
              to="/expenses"
              className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Manage expenses
            </Link>
          </div>
        </section>

        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Total spent</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">${totalSpent.toFixed(2)}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Expenses</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{expenseCount}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Categories</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{categories}</p>
          </div>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Recent expenses</h2>
              <p className="mt-1 text-sm text-slate-500">Latest transactions from your budget tracker.</p>
            </div>
            {loading && <span className="text-sm text-slate-500">Loading…</span>}
          </div>

          {error ? (
            <p className="mt-4 text-sm text-red-600">{error}</p>
          ) : recentExpenses.length === 0 ? (
            <p className="mt-4 text-slate-600">No recent expenses yet.</p>
          ) : (
            <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-500">Item</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-500">Category</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-500">Date</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-500">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {recentExpenses.map((expense) => (
                    <tr key={expense.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900">{expense.title}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{expense.category}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{new Date(expense.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-900">${Number(expense.amount).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
