"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-[#F5EFE7] border-b border-[#E5DED6] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <h1 className="text-lg font-semibold text-[#1F4E5F]">
          Dr. Maya Reynolds
        </h1>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-8 text-sm text-[#1F4E5F] font-medium">
          <a href="#" className="hover:opacity-70 transition">Blog</a>
          <a href="#" className="hover:opacity-70 transition">Contact</a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#1F4E5F] text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4 text-[#1F4E5F] text-sm font-medium">
          <a href="#" className="hover:opacity-70 transition">Blog</a>
          <a href="#" className="hover:opacity-70 transition">Contact</a>
        </div>
      )}
    </nav>
  );
}
