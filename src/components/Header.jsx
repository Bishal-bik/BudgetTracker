import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Header() {
  return (
    <header className="bg-slate-950 text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500 text-2xl font-bold text-white">
            B
          </div>
          <div>
            <p className="text-lg font-semibold">Budget Tracker</p>
            <p className="text-sm text-slate-300">Manage spending easily</p>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden gap-4 text-sm font-medium text-slate-300 md:flex">
            <Link to="/dashboard" className="transition hover:text-white">
              Dashboard
            </Link>
            <Link to="/expenses" className="transition hover:text-white">
              Expenses
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Header;
