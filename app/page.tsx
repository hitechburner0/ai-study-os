import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
          <h1 className="text-3xl font-bold text-blue-600">
            AI Study OS
          </h1>

          <div className="space-x-4">
            <Link href="/login">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
                Login
              </button>
            </Link>

            <Link href="/signup">
              <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-5 py-2 rounded-lg">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Side */}
          <div>
            <h2 className="text-5xl font-bold text-gray-800 leading-tight">
              Learn Smarter with
              <span className="text-blue-600"> AI Study OS</span>
            </h2>

            <p className="text-gray-600 mt-6 text-lg">
              Your personal AI-powered learning platform for Notes,
              Quiz, PDF Analysis, AI Tutor and Daily Study Planner.
            </p>

            <div className="mt-8 flex gap-4">
              <Link href="/signup">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl">
                  Get Started
                </button>
              </Link>

              <Link href="/login">
                <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-xl">
                  Login
                </button>
              </Link>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-8">

              <h3 className="text-2xl font-bold text-center text-blue-600 mb-8">
                AI Study OS Features
              </h3>

              <div className="grid grid-cols-2 gap-5">

                <div className="bg-blue-50 p-5 rounded-xl text-center">
                  📚
                  <h4 className="font-semibold mt-2">
                    Smart Notes
                  </h4>
                </div>

                <div className="bg-green-50 p-5 rounded-xl text-center">
                  🤖
                  <h4 className="font-semibold mt-2">
                    AI Tutor
                  </h4>
                </div>

                <div className="bg-yellow-50 p-5 rounded-xl text-center">
                  🧠
                  <h4 className="font-semibold mt-2">
                    Quiz Generator
                  </h4>
                </div>

                <div className="bg-red-50 p-5 rounded-xl text-center">
                  📄
                  <h4 className="font-semibold mt-2">
                    PDF Analysis
                  </h4>
                </div>

                <div className="bg-purple-50 p-5 rounded-xl text-center">
                  📅
                  <h4 className="font-semibold mt-2">
                    Study Planner
                  </h4>
                </div>

                <div className="bg-cyan-50 p-5 rounded-xl text-center">
                  📈
                  <h4 className="font-semibold mt-2">
                    Progress Tracking
                  </h4>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>
    </main>
  );
}