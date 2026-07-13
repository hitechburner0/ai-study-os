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

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mt-10">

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
        <div className="bg-white rounded-2xl shadow mt-10 p-8">

          <h2 className="text-2xl font-bold mb-6">
            Recent Activity
          </h2>

          <ul className="space-y-4">
            <li>✅ Completed JavaScript Basics Quiz</li>
            <li>📄 Uploaded Physics Notes PDF</li>
            <li>🤖 Asked AI Tutor about React Hooks</li>
            <li>📚 Created new Study Plan</li>
          </ul>

        </div>

      </section>

    </main>
  );
}