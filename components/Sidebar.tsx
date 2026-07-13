"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "Dashboard",
      icon: "🏠",
      href: "/dashboard",
    },
    {
      name: "My Notes",
      icon: "📚",
      href: "/notes",
    },
    {
      name: "AI Tutor",
      icon: "🤖",
      href: "#",
    },
    {
      name: "PDF Upload",
      icon: "📄",
      href: "#",
    },
    {
      name: "Quiz",
      icon: "🧠",
      href: "#",
    },
    {
      name: "Study Planner",
      icon: "📅",
      href: "#",
    },
    {
      name: "Settings",
      icon: "⚙️",
      href: "#",
    },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg p-6 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-10">
        AI Study OS
      </h1>

      <nav className="space-y-3">
        {menuItems.map((item) => (
          item.href === "#" ? (
            <button
              key={item.name}
              className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-200 transition"
            >
              {item.icon} {item.name}
            </button>
          ) : (
            <Link
              key={item.name}
              href={item.href}
              className={`block w-full px-4 py-3 rounded-xl transition ${
                pathname === item.href
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-200"
              }`}
            >
              {item.icon} {item.name}
            </Link>
          )
        ))}
      </nav>
    </aside>
  );
}