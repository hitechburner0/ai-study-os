"use client";

import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "@/lib/planner";

type Task = {
  id: string;
  title: string;
  subject: string;
  date: string;
  priority: string;
};

type Props = {
  refresh: number;
};

export default function TaskList({ refresh }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data as Task[]);
  };

  useEffect(() => {
    loadTasks();
  }, [refresh]);

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    loadTasks();
  };

  const badgeColor = (priority: string) => {
    if (priority === "High")
      return "bg-red-100 text-red-700";

    if (priority === "Medium")
      return "bg-yellow-100 text-yellow-700";

    return "bg-green-100 text-green-700";
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-2xl font-bold mb-6">
        📚 Today's Tasks
      </h2>

      {tasks.length === 0 ? (

        <div className="text-center text-gray-500 py-10">
          No Tasks Found
        </div>

      ) : (

        <div className="space-y-4">

          {tasks.map((task) => (

            <div
              key={task.id}
              className="flex justify-between items-center bg-slate-100 rounded-2xl p-5"
            >

              <div>

                <h3 className="font-bold text-lg">
                  {task.title}
                </h3>

                <p className="text-gray-500">
                  {task.subject}
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  📅 {task.date}
                </p>

              </div>

              <div className="flex items-center gap-3">

                <span
                  className={`px-4 py-2 rounded-full ${badgeColor(task.priority)}`}
                >
                  {task.priority}
                </span>

                <button
                  onClick={() => handleDelete(task.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}