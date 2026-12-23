import { Search, Bell, CircleHelp } from "lucide-react";

function Topbar() {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-white">
          Dashboard
        </h2>
        <p className="text-sm text-slate-500">
          Welcome to your data workspace
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2">
          <Search size={17} className="text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-white w-36"
          />
        </div>

        <Bell size={19} className="text-slate-400 cursor-pointer" />
        <CircleHelp size={19} className="text-slate-400 cursor-pointer" />

        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
          D
        </div>
      </div>
    </header>
  );
}

export default Topbar;