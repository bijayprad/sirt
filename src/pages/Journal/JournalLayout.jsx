import { Outlet, NavLink } from "react-router-dom";

export default function JournalLayout() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">International Journal of Silkroad Insitute of Research and Training (IJSIRT)</h1>

      <nav className="mb-6 flex gap-4">
        <NavLink
          to="/journal"
          end
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg font-semibold transition-all ${
              isActive ? "bg-blue-600 text-white" : "text-gray-800 hover:bg-gray-100"
            }`
          }
        >
          Journal Home
        </NavLink>

        <NavLink
          to="editorial"
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg font-semibold transition-all ${
              isActive ? "bg-blue-600 text-white" : "text-gray-800 hover:bg-gray-100"
            }`
          }
        >
          Editorial Board
        </NavLink>

        <NavLink
          to="guidelines"
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg font-semibold transition-all ${
              isActive ? "bg-blue-600 text-white" : "text-gray-800 hover:bg-gray-100"
            }`
          }
        >
          Guidelines
        </NavLink>

        <NavLink
          to="archieve"
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg font-semibold transition-all ${
              isActive ? "bg-blue-600 text-white" : "text-gray-800 hover:bg-gray-100"
            }`
          }
        >
          Archives
        </NavLink>
      </nav>

      {/* Render the child page */}
      <Outlet />
    </div>
  );
}

