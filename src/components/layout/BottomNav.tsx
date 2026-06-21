import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/practice", label: "Practice", icon: "🧮" },
  { to: "/dashboard", label: "Stats", icon: "📊" },
  { to: "/history", label: "History", icon: "📋" },
  { to: "/achievements", label: "Badges", icon: "🏆" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200/80 bg-white/90 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)] pt-1 sm:max-w-xl md:max-w-2xl">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[10px] font-medium transition sm:text-xs ${
                isActive
                  ? "text-brand-600 dark:text-brand-400"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`
            }
          >
            <span className="text-lg leading-none">{link.icon}</span>
            <span className="truncate">{link.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
