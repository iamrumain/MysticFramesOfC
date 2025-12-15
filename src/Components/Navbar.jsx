import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "#" },
    { name: "About", path: "#about" },
    { name: "Album", path: "#" },
    { name: "Collection", path: "#" },
  ];

  return (
    <nav className="flex items-center border mx-4 max-md:w-full justify-center mt-2 border-slate-700 px-6 py-4 rounded-full text-white text-sm relative">
      
      {/* Logo */}
      {/* <a href="/">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="4.706" cy="16" r="4.706" fill="#D9D9D9" />
          <circle cx="16.001" cy="4.706" r="4.706" fill="#D9D9D9" />
          <circle cx="16.001" cy="27.294" r="4.706" fill="#D9D9D9" />
          <circle cx="27.294" cy="16" r="4.706" fill="#D9D9D9" />
        </svg>
      </a> */}

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 ml-7">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.path}
            className="relative overflow-hidden h-6 group"
          >
            <span className="block group-hover:-translate-y-full transition-transform duration-300">
              {link.name}
            </span>
            <span className="block absolute top-full left-0 group-hover:-translate-y-full transition-transform duration-300">
              {link.name}
            </span>
          </a>
        ))}
      </div>

      {/* Desktop Buttons */}
      <div className="hidden ml-14 md:flex items-center gap-4">
        <button className="border border-slate-600 hover:bg-slate-800 px-4 py-2 rounded-full">
          Contact
        </button>
        <button className="bg-white text-black px-4 py-2 rounded-full hover:bg-slate-100 transition">
          Get Started
        </button>
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-gray-300"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-24 left-0 w-full bg-black flex flex-col items-center gap-4 py-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className="hover:text-indigo-500"
            >
              {link.name}
            </a>
          ))}

          <button className="border border-slate-600 px-4 py-2 rounded-full">
            Contact
          </button>
          <button className="bg-white text-black px-4 py-2 rounded-full">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
