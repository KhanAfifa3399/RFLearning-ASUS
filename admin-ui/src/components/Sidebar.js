import { useNavigate, useLocation } from "react-router-dom";
import { logout } from "../utils/auth";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };
  const isActive = (path) => location.pathname.startsWith(path);

  const baseClass =
    "w-full text-left px-4 py-3 rounded transition";

  const activeClass = "bg-green-700 text-white";
  const inactiveClass = "text-green-300 hover:bg-green-800";

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-green-900 border-r border-green-800 p-6 flex flex-col justify-between">

      <div>
        <h2 className="text-2xl font-bold text-white">RF Learning</h2>
        <p className="text-sm text-green-300 mt-1">Administration Panel</p>
      </div>

      <nav className="space-y-2 mt-6">

        <button
          onClick={() => navigate("/dashboard")}
          className={`${baseClass} ${
            isActive("/dashboard") ? activeClass : inactiveClass
          }`}
        >
          Dashboard
        </button>

        <button
          onClick={() => navigate("/users")}
          className={`${baseClass} ${
            isActive("/users") ? activeClass : inactiveClass
          }`}
        >
          Users
        </button>

        <button
          onClick={() => navigate("/courses")}
          className={`${baseClass} ${
            isActive("/courses") ? activeClass : inactiveClass
          }`}
        >
          Courses
        </button>
      </nav>

      <div>
        <div className="border-t border-green-800 pt-5">
          <p className="text-xs text-green-400">Environment</p>
          <p className="text-sm text-white mt-1">Production</p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-5 bg-green-800 hover:bg-green-700 text-white py-3 rounded"
        >
          Logout
        </button>
      </div>

    </aside>
  );
}