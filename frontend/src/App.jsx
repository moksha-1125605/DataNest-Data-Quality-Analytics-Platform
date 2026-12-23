
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import { Routes, Route, Navigate } from "react-router-dom";
import DatasetPreview from "./pages/DatasetPreview";

function ComingSoon({ title }) {
  return (
    <div className="max-w-4xl mx-auto py-16 text-center">
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      <p className="text-slate-400 mt-3">
        This section will be implemented as part of the DataNest MVP.
      </p>
    </div>
  );
}


function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Topbar />

        <section className="p-8">
          <Dashboard />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/preview" element={<DatasetPreview />} />
            <Route path="/datasets" element={<ComingSoon title="Datasets" />} />
            <Route path="/quality" element={<ComingSoon title="Data Quality" />} />
            <Route path="/analytics" element={<ComingSoon title="Analytics" />} />
            <Route path="/reports" element={<ComingSoon title="Reports" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </section>
      </main>
    </div>
  );
}

export default App;