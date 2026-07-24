"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
    href: "/ai-tutor",
  },
  {
    name: "AI Notes",
    icon: "📝",
    href: "/ai-notes",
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

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen bg-white border-r border-slate-200 shadow-sm sticky top-0">
      <div className="p-8">
        
        {/* Title */}
        <h1 className="text-3xl font-extrabold text-blue-600 flex items-center gap-2">
          <span>🤖</span> AI Study OS
        </h1>

        {/* Subtitle */}
        <p className="text-slate-500 text-sm mt-2 font-medium">
          Smart Learning Powered by AI
        </p>

        {/* Navigation Items */}
        <nav className="mt-10 space-y-2">
          {menuItems.map((item) => {
            const active = item.href !== "#" && pathname === item.href;

            const className = active
              ? "flex items-center gap-3 rounded-2xl bg-blue-600 px-5 py-4 text-white font-semibold shadow-md shadow-blue-200 transition-all"
              : "flex items-center gap-3 rounded-2xl px-5 py-4 text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium transition-all duration-200";

            // For links not ready yet (#)
            if (item.href === "#") {
              return (
                <button
                  key={item.name}
                  type="button"
                  className={`${className} w-full text-left`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              );
            }

            // For active/live route links
            return (
              <Link
                key={item.name}
                href={item.href}
                className={className}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

      </div>
    </aside>
  );
}