import {
    Database,
    ShieldCheck,
    AlertTriangle,
    BrainCircuit,
    Upload,
    ArrowUpRight,
    DessertIcon,
} from "lucide-react"

const stats = [
    {
        title: "Total Database",
        value: "-",
        description: "Datasets Uploaded",
        icon: Database,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
    },
    {
        title: "Quality Score",
        value: "-",
        description: "Average quality",
        icon: ShieldCheck,
        color: "text-green-400",
        bg: "bg-green-500/10",
    },
    {
        title: "Issues Detected",
        value: "-",
        description: "Across all datasets",
        icon: AlertTriangle,
        color: "text-amber-400",
        bg: "bg-amber-500/10",
    },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Overview</h1>
          <p className="text-slate-400 mt-1">
            Inspect your datasets and understand their quality.
          </p>
        </div>

        <Link
          to="/upload"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2.5 rounded-lg text-white text-sm"
        >
          <Upload size={17} />
          Upload Dataset
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-400">{stat.title}</p>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon size={20} className={stat.color} />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white mt-4">
                {stat.value}
              </h2>
              <p className="text-xs text-slate-500 mt-2">{stat.description}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-white">Recent Datasets</h2>
            <p className="text-sm text-slate-500 mt-1">
              Your uploaded files will appear here.
            </p>
          </div>
          <Link to="/datasets" className="text-sm text-blue-400 hover:text-blue-300">
            View all <ArrowUpRight size={15} className="inline" />
          </Link>
        </div>

        <div className="rounded-lg border border-dashed border-slate-700 p-10 text-center">
          <Database className="mx-auto text-slate-500 mb-3" size={30} />
          <p className="text-white font-medium">No datasets to display yet</p>
          <p className="text-sm text-slate-400 mt-2">
            Upload a CSV file to start profiling and analyzing your data.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 mt-5 text-sm text-blue-400 hover:text-blue-300"
          >
            Upload your first dataset <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Get Started</h2>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <Upload className="text-blue-400 mb-4" size={25} />
          <h3 className="text-white font-semibold">Upload a Dataset</h3>
          <p className="text-sm text-slate-400 mt-2">
            Import a CSV file to inspect its structure, assess data quality, and explore its statistics.
          </p>
          <Link to="/upload" className="text-blue-400 text-sm mt-4 inline-flex items-center gap-2">
            Upload now <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
