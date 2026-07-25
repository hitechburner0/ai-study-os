"use client";

import { useEffect, useState } from "react";

type Props = {
  onSave: (title: string, content: string) => void;
  editing?: boolean;
  initialTitle?: string;
  initialContent?: string;
};

export default function AddNoteModal({
  onSave,
  editing = false,
  initialTitle = "",
  initialContent = "",
}: Props) {

  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    setTitle(initialTitle);
    setContent(initialContent);
  }, [initialTitle, initialContent]);

  const handleSubmit = () => {

    if (!title.trim() || !content.trim()) {
      alert("Please fill all fields");
      return;
    }

    onSave(title, content);

    if (!editing) {
      setTitle("");
      setContent("");
    }

  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        {editing ? "✏ Edit Note" : "➕ Add New Note"}
      </h2>

      <input
        type="text"
        placeholder="Note Title"
        className="w-full border rounded-xl p-3 mb-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note..."
        className="w-full border rounded-xl p-3 h-40"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
      >
        {editing ? "Update Note" : "Save Note"}
      </button>

    </div>
  );
}