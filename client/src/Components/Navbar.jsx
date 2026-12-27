
import React from "react";
import { MessageCircle, Menu } from "lucide-react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#F8F5F0] px-6 md:px-16 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div className="bg-[#C45B49] text-white p-2 rounded-xl">
            <MessageCircle size={23} />
          </div>

          <span className="text-2xl font-bold text-[#292522] tracking-tight">
            Chatly<span className="text-[#C45B49]">.</span>
          </span>
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-9">
          <NavLink
            to="/"
            className="text-[#514941] hover:text-[#C45B49] transition font-medium"
          >
            Home
          </NavLink>

          <a
            href="#features"
            className="text-[#514941] hover:text-[#C45B49] transition font-medium"
          >
            Features
          </a>

          <a
            href="#about"
            className="text-[#514941] hover:text-[#C45B49] transition font-medium"
          >
            About
          </a>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className="hidden sm:block px-5 py-2.5 text-[#514941] font-semibold hover:text-[#C45B49] transition"
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="bg-[#C45B49] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#A94738] transition duration-300"
          >
            Sign Up
          </NavLink>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
