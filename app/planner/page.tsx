"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AddTaskForm from "@/components/AddTaskForm";
import TaskList from "@/components/TaskList";

export default function PlannerPage() {
  const [refresh, setRefresh] = useState(0);

  const reloadTasks = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <section className="flex-1 p-10">

        <Navbar
          email="student@example.com"
          onLogout={() => {}}
        />

        {/* Hero */}
        <div className="mt-10 rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white p-8 shadow-xl">

          <h1 className="text-5xl font-bold">
            📅 Study Planner
          </h1>

          <p className="mt-4 text-blue-100 text-lg">
            Organize your study schedule and complete your daily goals.
          </p>

        </div>

        {/* Planner Layout */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

          {/* Add Task */}

          <AddTaskForm
            onTaskAdded={reloadTasks}
          />

          {/* Task List */}

          <div className="lg:col-span-2">

            <TaskList
              refresh={refresh}
            />

          </div>

        </div>

      </section>

    </main>
  );
}