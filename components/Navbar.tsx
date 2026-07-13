type NavbarProps = {
    email: string;
    onLogout: () => void;
  };
  
  export default function Navbar({
    email,
    onLogout,
  }: NavbarProps) {
    return (
      <div className="flex justify-between items-center">
  
        <div>
          <h2 className="text-4xl font-bold">
            Welcome Back 👋
          </h2>
  
          <p className="text-gray-600 mt-2">
            Let's continue your learning journey.
          </p>
        </div>
  
        <div className="flex items-center gap-4">
  
          <div className="bg-white px-5 py-3 rounded-xl shadow">
            👤 {email}
          </div>
  
          <button
            onClick={onLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl"
          >
            Logout
          </button>
  
        </div>
  
      </div>
    );
  }