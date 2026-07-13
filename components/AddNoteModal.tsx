"use client";

import { useState } from "react";

type Props = {
  onAdd: (title: string, content: string) => void;
};

export default function AddNoteModal({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    onAdd(title, content);

    setTitle("");
    setContent("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        Add New Note
      </h2>

      <input
        type="text"
        placeholder="Note Title"
        className="w-full border p-3 rounded-lg mb-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note..."
        className="w-full border p-3 rounded-lg h-40"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
      >
        Save Note
      </button>

    </div>
  );
}