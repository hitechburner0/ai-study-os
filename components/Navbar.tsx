type NavbarProps = {
  email: string;
  onLogout: () => void;
};

export default function Navbar({
  email,
  onLogout,
}: NavbarProps) {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-xl">

      {/* Left Section */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">
          👋 Welcome Back
        </h1>

        <p className="text-gray-700 mt-2">
          Continue your learning journey with AI Study OS.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex flex-wrap items-center gap-4">

        {/* Search */}
        <input
          type="text"
          placeholder="Search..."
          className="w-64 px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Notification */}
        <button
          className="w-12 h-12 rounded-2xl bg-white shadow hover:bg-gray-100 transition"
        >
          🔔
        </button>

        {/* User */}
        <div className="px-4 py-3 rounded-2xl bg-white shadow text-gray-800 font-medium">
          👤 {email}
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 transition"
        >
          Logout
        </button>

      </div>

    </div>
  );
}