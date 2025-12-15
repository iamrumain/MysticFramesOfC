import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "#" },
    { name: "About", path: "#about" },
    { name: "Album", path: "#gallery" },
    { name: "Collection", path: "#collection" },
  ];

  return (
    <header className="w-full flex justify-center pt-4 z-50 relative">
      <nav
        className="
          w-full max-w-6xl
          flex items-center justify-between
          px-6 py-3
          rounded-full
          border border-slate-700
          bg-black/60 backdrop-blur
          text-white text-sm
          relative
        "
        role="navigation"
        aria-label="Main navigation"
      >
        {/* LOGO */}
        <a href="/" className="font-semibold tracking-wide">
          Mystic
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="
                relative h-5 overflow-hidden
                font-medium
                group
              "
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                {link.name}
              </span>
              <span className="absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                {link.name}
              </span>
            </a>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-4 py-2 rounded-full border border-slate-600 hover:bg-slate-800 transition">
            Contact
          </button>
          <button className="px-4 py-2 rounded-full bg-white text-black hover:bg-slate-100 transition">
            Get Started
          </button>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* MOBILE MENU */}
        <div
          className={`
            absolute left-1/2 top-full mt-4
            w-[92%]
            -translate-x-1/2
            rounded-2xl
            border border-slate-700
            bg-black/95
            backdrop-blur
            px-6 py-6
            flex flex-col items-center gap-5
            md:hidden
            transition-all duration-300
            ${menuOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
          `}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-base hover:text-indigo-400 transition"
            >
              {link.name}
            </a>
          ))}

          <button className="w-full px-4 py-2 rounded-full border border-slate-600">
            Contact
          </button>
          <button className="w-full px-4 py-2 rounded-full bg-white text-black">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
