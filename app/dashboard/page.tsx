"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { checkAuth } from "../../lib/auth";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";

export default function Dashboard() {
  const router = useRouter();

  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = checkAuth((user) => {
      if (!user) {
        router.push("/login");
      } else {
        setUserEmail(user.email || "");
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <section className="flex-1 p-10">

        {/* Navbar */}
        <Navbar
          email={userEmail}
          onLogout={handleLogout}
        />
{/* Hero Section */}

<div className="mt-10 rounded-3xl p-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl">

  <div className="flex justify-between items-center flex-wrap gap-8">

    <div>

      <h1 className="text-5xl font-bold">
        👋 Welcome Back
      </h1>

      <p className="mt-4 text-lg text-blue-100">
        Continue your learning journey with AI Study OS.
      </p>

      <div className="mt-8">

        <p className="mb-3 font-semibold">
          Today's Goal
        </p>

        <div className="w-96 h-4 bg-white/30 rounded-full overflow-hidden">

          <div className="h-4 w-[70%] bg-white rounded-full"></div>

        </div>

        <p className="mt-3 text-sm">
          70% Completed
        </p>

      </div>

    </div>

    <div className="grid grid-cols-2 gap-5">

      <div className="bg-white/20 backdrop-blur rounded-2xl p-5">
        <h3 className="text-sm">🔥 Study Streak</h3>
        <p className="text-3xl font-bold mt-2">
          14 Days
        </p>
      </div>

      <div className="bg-white/20 backdrop-blur rounded-2xl p-5">
        <h3 className="text-sm">📚 Notes</h3>
        <p className="text-3xl font-bold mt-2">
          12
        </p>
      </div>

      <div className="bg-white/20 backdrop-blur rounded-2xl p-5">
        <h3 className="text-sm">🧠 Quiz</h3>
        <p className="text-3xl font-bold mt-2">
          92%
        </p>
      </div>

      <div className="bg-white/20 backdrop-blur rounded-2xl p-5">
        <h3 className="text-sm">📄 PDFs</h3>
        <p className="text-3xl font-bold mt-2">
          5
        </p>
      </div>

    </div>

  </div>

</div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

          <StatsCard
            title="Total Notes"
            value="12"
            color="text-blue-600"
          />

          <StatsCard
            title="PDFs Uploaded"
            value="5"
            color="text-green-600"
          />

          <StatsCard
            title="Quiz Score"
            value="92%"
            color="text-yellow-500"
          />

          <StatsCard
            title="Study Streak"
            value="14 Days"
            color="text-red-500"
          />

        </div>

        {/* Recent Activity */}

<div className="mt-10 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 shadow-xl">

  <div className="flex justify-between items-center mb-6">

    <h2 className="text-2xl font-bold text-white">
      📈 Recent Activity
    </h2>

    <span className="text-blue-300 text-sm">
      Last 7 Days
    </span>

  </div>

  <div className="space-y-4">

    <div className="flex items-center justify-between bg-white/10 rounded-2xl p-4">
      <div>
        <h3 className="text-white font-semibold">
          📚 JavaScript Notes Updated
        </h3>
        <p className="text-gray-300 text-sm">
          Today • 10:30 AM
        </p>
      </div>

      <span className="text-green-400 font-semibold">
        Completed
      </span>
    </div>

    <div className="flex items-center justify-between bg-white/10 rounded-2xl p-4">
      <div>
        <h3 className="text-white font-semibold">
          🤖 AI Tutor Session
        </h3>
        <p className="text-gray-300 text-sm">
          Yesterday
        </p>
      </div>

      <span className="text-blue-400 font-semibold">
        Success
      </span>
    </div>

    <div className="flex items-center justify-between bg-white/10 rounded-2xl p-4">
      <div>
        <h3 className="text-white font-semibold">
          🧠 Quiz Completed
        </h3>
        <p className="text-gray-300 text-sm">
          Score : 92%
        </p>
      </div>

      <span className="text-yellow-400 font-semibold">
        Excellent
      </span>
    </div>

    <div className="flex items-center justify-between bg-white/10 rounded-2xl p-4">
      <div>
        <h3 className="text-white font-semibold">
          📄 PDF Uploaded
        </h3>
        <p className="text-gray-300 text-sm">
          Physics Notes
        </p>
      </div>

      <span className="text-purple-400 font-semibold">
        Processed
      </span>
    </div>

  </div>

</div>

      </section>

    </main>
  );
}