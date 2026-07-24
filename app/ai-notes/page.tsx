"use client";

import { useState } from "react";

export default function AINotesPage() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/ai-notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (data.success) {
        setNotes(data.notes);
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
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-blue-600">
          📚 AI Notes Generator
        </h1>

        <p className="text-gray-600 mt-2">
          Enter any topic and let AI generate smart study notes.
        </p>

        <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

          <label className="font-semibold">
            Topic
          </label>

          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Example: Photosynthesis"
            className="w-full mt-3 border rounded-xl px-4 py-3 outline-none"
          />

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Notes"}
          </button>

        </div>

        {notes && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

            <div className="flex justify-between items-center">

              <h2 className="text-2xl font-bold">
                📖 AI Notes
              </h2>

              <button
                onClick={() => navigator.clipboard.writeText(notes)}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
              >
                Copy
              </button>

            </div>

            <pre className="whitespace-pre-wrap mt-6 text-gray-700">
              {notes}
            </pre>

          </div>
        )}

      </div>
    </main>
  );
}