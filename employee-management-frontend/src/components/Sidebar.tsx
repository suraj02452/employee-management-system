import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface NavItem {
  label: string;
  path: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Employee Management", path: "/employees", adminOnly: true },
  { label: "Attendance", path: "/attendance" },
  { label: "Leave Requests", path: "/leave" },
  { label: "Payroll", path: "/payroll" },
];

function Sidebar() {
  const { role, logout } = useAuth();

  const visibleItems = navItems.filter(
    (item) => !item.adminOnly || role === "ROLE_ADMIN",
  );

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen flex flex-col">
      <div className="px-6 py-5 border-b border-slate-800">
        <h1 className="text-white font-bold text-lg">APEX EMS</h1>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
