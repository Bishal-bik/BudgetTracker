import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";

const ExpensePage = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ title: "", amount: "", category: "Other", date: "", note: "" });

  const loadExpenses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("http://localhost:5000/expenses");
      if (!response.ok) throw new Error("Failed to load expenses");
      const data = await response.json();
      setExpenses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.title || form.amount === "") {
      setError("Title and amount are required.");
      return;
    }

    try {
      setError(null);
      const response = await fetch("http://localhost:5000/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          amount: Number(form.amount),
          category: form.category,
          date: form.date,
          note: form.note,
        }),
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body?.message || "Failed to add expense");
      }
      setForm({ title: "", amount: "", category: "Other", date: "", note: "" });
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError(null);
      const response = await fetch(`http://localhost:5000/expenses/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete expense");
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-500">Expense Manager</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Add and review your expenses</h1>
              <p className="mt-2 text-slate-600">Quickly add spending details and see your latest transactions.</p>
            </div>
            <button
              onClick={loadExpenses}
              className="inline-flex items-center justify-center rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            >
              Refresh list
            </button>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Add expense</h2>
            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Title</span>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-500"
                    placeholder="Grocery shopping"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Amount</span>
                  <input
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    type="number"
                    step="0.01"
                    className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-500"
                    placeholder="120.50"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Category</span>
                  <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-500"
                    placeholder="Food"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Date</span>
                  <input
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    type="date"
                    className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-500"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Note</span>
                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  rows="4"
                  className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-500"
                  placeholder="Optional note"
                />
              </label>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                Add Expense
              </button>
            </form>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Expenses</p>
                <h2 className="text-2xl font-semibold text-slate-900">Recent transactions</h2>
              </div>
            </div>

            {loading ? (
              <p className="mt-6 text-slate-600">Loading expenses...</p>
            ) : expenses.length === 0 ? (
              <p className="mt-6 text-slate-600">No expenses found yet.</p>
            ) : (
              <div className="mt-6 space-y-4">
                {expenses.map((expense) => (
                  <div key={expense.id} className="rounded-3xl border border-slate-200 p-4 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-lg font-semibold text-slate-900">{expense.title}</p>
                        <p className="text-sm text-slate-500">{expense.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-slate-900">${Number(expense.amount).toFixed(2)}</p>
                        <p className="text-sm text-slate-500">{new Date(expense.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    {expense.note && <p className="mt-3 text-sm text-slate-600">{expense.note}</p>}
                    <button
                      type="button"
                      onClick={() => handleDelete(expense.id)}
                      className="mt-4 rounded-2xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ExpensePage;
