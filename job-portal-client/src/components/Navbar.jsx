import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBarsStaggered, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const navItems = [
    { path: "/", title: "Start a Search" },
    { path: "/my-job", title: "My Jobs" },
    { path: "/salary", title: "Salary Estimate" },
    { path: "/post-job", title: "Post a Job" },
  ];

  return (
    <header className="max-w-screen container mx-auto xl:px-24 px-4 bg-white shadow-sm">
      <nav className="flex justify-between items-center py-5">
        {/* LOGO SECTION */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-semibold text-gray-900">
          <svg
            width="30"
            height="30"
            viewBox="0 0 29 30"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
          >
            <circle
              cx="12.0143"
              cy="12.5143"
              r="12.0143"
              fill="#2563eb"
              fillOpacity="0.35"
            />
            <circle
              cx="16.9857"
              cy="17.4857"
              r="12.0143"
              fill="#2563eb"
            />
          </svg>
          <span>JobJunction</span>
        </Link>

        {/* NAV ITEMS FOR DESKTOP */}
        <ul className="hidden md:flex gap-10">
          {navItems.map(({ path, title }) => (
            <li key={path} className="text-base text-gray-700 hover:text-blue-600">
              <NavLink
                to={path}
                className={({ isActive }) =>
                  isActive ? "text-blue-600 font-semibold" : ""
                }
              >
                {title}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* AUTH BUTTONS (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/login"
            className="py-2 px-5 border border-gray-300 rounded-lg text-gray-800 hover:bg-gray-100"
          >
            Login
          </Link>
          <Link
            to="/sign-up"
            className="py-2 px-5 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Sign up
          </Link>
        </div>

        {/* MOBILE MENU TOGGLER */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isMenuOpen ? (
              <FaXmark className="w-6 h-6 text-gray-800" />
            ) : (
              <FaBarsStaggered className="w-6 h-6 text-gray-800" />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`px-5 bg-gray-900 py-5 rounded-md ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >
        <ul className="space-y-2">
          {navItems.map(({ path, title }) => (
            <li key={path} className="text-white">
              <NavLink
                to={path}
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-medium" : ""
                }
              >
                {title}
              </NavLink>
            </li>
          ))}

          <li className="text-white">
            <Link to="/login">Login</Link>
          </li>
          <li className="text-white">
            <Link to="/login">Logout</Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
