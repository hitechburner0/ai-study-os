"use client";

import { useState } from "react";

export default function PDFUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF first.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/pdf-summary", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSummary(data.summary);
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-100 p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-600">
          📄 AI PDF Upload
        </h1>

        <p className="text-gray-600 mt-2">
          Upload your study material and let AI summarize it.
        </p>

        <div className="bg-white mt-10 rounded-2xl shadow-lg p-10">
          <div className="border-2 border-dashed border-blue-400 rounded-2xl p-16 text-center">
            <h2 className="text-2xl font-bold">
              Drag & Drop PDF Here
            </h2>

            <p className="text-gray-500 mt-3">or</p>

            <input
              type="file"
              accept=".pdf"
              className="mt-6"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  setFile(e.target.files[0]);
                }
              }}
            />

            <button
              onClick={handleUpload}
              disabled={loading}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl disabled:opacity-50"
            >
              {loading ? "Analyzing PDF..." : "Upload & Summarize"}
            </button>
          </div>
        </div>

        {summary && (
          <div className="mt-10 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-5">
              📄 AI Summary
            </h2>

            <pre className="whitespace-pre-wrap text-gray-700">
              {summary}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}