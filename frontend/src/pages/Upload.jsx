
import { useState } from "react";

import {
  UploadCloud,
  FileSpreadsheet,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function Upload() {

  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (selectedFile) => {

    setError("");

    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith(".csv")) {
      setFile(null);
      setError("Please select a CSV file.");
      return;
    }

    if (selectedFile.size === 0) {
      setFile(null);
      setError("The selected file is empty.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setFile(null);
      setError("File size must be less than 10 MB.");
      return;
    }

    setFile(selectedFile);
  };


  const handleDrop = (event) => {

    event.preventDefault();

    setIsDragging(false);

    const droppedFile = event.dataTransfer.files[0];

    handleFile(droppedFile);
  };

  const handleUpload = () => {

    if (!file) return;

    alert(`${file.name} is selected. Backend integration comes next.`);
  };


  const formatSize = (bytes) => {

    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };


  return (

    <div className="max-w-5xl mx-auto space-y-8">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Upload Dataset
        </h1>

        <p className="text-slate-400 mt-2">
          Upload a CSV file to begin data quality assessment and analysis.
        </p>
      </div>


      {/* Drag and drop area */}
      <div
        onDragOver={(event) => event.preventDefault()}
        onDragEnter={() => setIsDragging(true)}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition ${
          isDragging
            ? "border-blue-400 bg-blue-500/10"
            : "border-slate-700 bg-slate-900"
        }`}
      >

        <div className="flex justify-center mb-5">
          <div className="bg-blue-500/10 p-5 rounded-full">
            <UploadCloud size={35} className="text-blue-400" />
          </div>
        </div>

        <h2 className="text-lg font-semibold text-white">
          Drag and drop your CSV file here
        </h2>

        <p className="text-slate-400 text-sm mt-2">
          or browse files from your computer
        </p>

        <label className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm cursor-pointer">

          Browse Files

          <input
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(event) => {
              handleFile(event.target.files[0]);
              event.target.value = "";
            }}
          />

        </label>

        <p className="text-xs text-slate-500 mt-5">
          Supported format: CSV · Maximum size: 10 MB
        </p>

      </div>


      {/* Error message */}
      {error && (

        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400">

          <AlertCircle size={20} />

          <p className="text-sm">{error}</p>

        </div>

      )}


      {/* Selected file information */}
      {file && (

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="bg-green-500/10 p-3 rounded-lg">

                <FileSpreadsheet
                  size={25}
                  className="text-green-400"
                />

              </div>

              <div>

                <h3 className="text-white font-medium">
                  {file.name}
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                  {formatSize(file.size)}
                </p>

              </div>

            </div>

            <button
              onClick={() => setFile(null)}
              className="text-slate-400 hover:text-red-400"
              aria-label="Remove selected file"
            >
              <X size={20} />
            </button>

          </div>

          <div className="flex items-center gap-2 mt-5 text-green-400 text-sm">

            <CheckCircle2 size={17} />

            File passed basic checks

          </div>

        </div>

      )}


      {/* Continue button */}
      <div className="flex justify-end">

        <button
          onClick={handleUpload}
          disabled={!file}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white px-6 py-3 rounded-lg text-sm font-medium"
        >
          Continue to Analysis
        </button>

      </div>

    </div>

  );
}

export default Upload;
