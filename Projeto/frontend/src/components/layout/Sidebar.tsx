import { NavLink } from "react-router-dom";
import { FiScissors } from "react-icons/fi";

import { navigationItems } from "../../routes/navigation";

export function Sidebar(): JSX.Element {
  return (
    <aside className="border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95 lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:w-72 lg:border-r">
      <div className="flex h-full flex-col px-4 py-5">
        <div className="mb-6 flex items-center gap-3 px-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm dark:bg-blue-500">
            <FiScissors className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
              Barbearia
            </p>
            <p className="text-lg font-bold text-slate-950 dark:text-white">Admin</p>
          </div>
        </div>

        <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Navegação principal">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  [
                    "flex min-w-fit items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-600 text-white shadow-sm dark:bg-blue-500"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
                  ].join(" ")
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
