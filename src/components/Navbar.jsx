import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/courses", label: "Courses" },
    // Removed old /research link
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-700">
          <img src="/assets/sirtlogo.png" alt="SIRT Logo" className="h-10 w-auto" />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-6 items-center">

          {/* Regular Links before Journal */}
          {links.slice(0, 3).map((l) => (
            <NavLink
              key={l.path}
              to={l.path}
              className={({ isActive }) =>
                `font-semibold px-3 py-2 rounded-lg transition-all ${
                  isActive ? "bg-blue-600 text-white shadow" : "text-gray-800 hover:bg-gray-100"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {/* Journal Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className={`font-semibold px-3 py-2 rounded-lg transition-all ${
                pathname.startsWith("/journal")
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-800 hover:bg-gray-100"
              }`}
            >
              Journal ▾
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                <NavLink
                  to="/journal"
                  className={({ isActive }) =>
                    `block px-4 py-2 hover:bg-gray-100 ${isActive ? "bg-blue-100" : ""}`
                  }
                  onClick={() => setOpen(false)}
                >
                  Journal Home
                </NavLink>
                <NavLink
                  to="/journal/editorial"
                  className={({ isActive }) =>
                    `block px-4 py-2 hover:bg-gray-100 ${isActive ? "bg-blue-100" : ""}`
                  }
                  onClick={() => setOpen(false)}
                >
                  Editorial Board
                </NavLink>
                <NavLink
                  to="/journal/guidelines"
                  className={({ isActive }) =>
                    `block px-4 py-2 hover:bg-gray-100 ${isActive ? "bg-blue-100" : ""}`
                  }
                  onClick={() => setOpen(false)}
                >
                  Guidelines
                </NavLink>
                <NavLink
                  to="/journal/archieve"
                  className={({ isActive }) =>
                    `block px-4 py-2 hover:bg-gray-100 ${isActive ? "bg-blue-100" : ""}`
                  }
                  onClick={() => setOpen(false)}
                >
                  Archives
                </NavLink>
              </div>
            )}
          </div>

          {/* Contact Link at the end */}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `font-semibold px-3 py-2 rounded-lg transition-all ${
                pathname === "/contact"
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-800 hover:bg-gray-100"
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        {/* Mobile menu placeholder */}
        <div className="md:hidden">{/* Optional: Add mobile menu later */}</div>
      </div>
    </nav>
  );
}
