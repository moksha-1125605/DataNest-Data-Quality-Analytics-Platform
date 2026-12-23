import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Database,
    ShieldCheck,
    ChartNoAxesCombined,
    FileText,
    Settings,
    UploadCloud
} from "lucide-react";

const navigation = [
    { name: "Dashboard", icon: LayoutDashboard},
    { name: "Datasets", icon: Database},
    { name: "Upload Dataset", path: "/upload", icon: UploadCloud },
    { name: "Data Quality", icon: ShieldCheck},
    { name: "Analytics", icon: ChartNoAxesCombined},
    { name: "Reports", icon: FileText},
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen shrink-0 bg-slate-900 border-r border-slate-800 p-5 flex flex-col">
      <div className="text-2xl font-bold text-blue-400 mb-10">DataNest</div>

      <p className="text-xs uppercase tracking-wider text-slate-500 mb-4">
        Workspace
      </p>

      <nav className="space-y-2" aria-label="Main navigation">
        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6">
        <button
          type="button"
          className="flex items-center gap-3 text-slate-400 hover:text-white"
        >
          <Settings size={19} />
          Settings
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
