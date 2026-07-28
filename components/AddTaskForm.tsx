"use client";

import { useState } from "react";
import { addTask } from "@/lib/planner";

type Props = {
  onTaskAdded: () => void;
};

export default function AddTaskForm({ onTaskAdded }: Props) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title || !subject || !date) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      await addTask(
        title,
        subject,
        date,
        priority
      );

      setTitle("");
      setSubject("");
      setDate("");
      setPriority("Low");

      onTaskAdded();

      alert("Task Added Successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Failed to save task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-2xl font-bold mb-6">
        ➕ Add Study Task
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded-xl p-3 mb-4"
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full border rounded-xl p-3 mb-4"
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full border rounded-xl p-3 mb-4"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full border rounded-xl p-3 mb-6"
      >
        <option value="Low">🟢 Low</option>
        <option value="Medium">🟡 Medium</option>
        <option value="High">🔴 High</option>
      </select>

      <button
        onClick={handleSave}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
      >
        {loading ? "Saving..." : "Save Task"}
      </button>

    </div>
  );
}