"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Search, Upload, User, Gamepad2, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100/80 bg-white/80 backdrop-blur">
      {/* wider container so search can really stretch */}
      <div className="mx-auto flex h-20 max-w-screen-2xl items-center px-3 sm:px-4 lg:px-6">
        {/* Left: Logo + Beta */}
        <div className="flex flex-shrink-0 items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/3DIMLI_LOGO.svg"
              alt="3dimli Logo"
              width={110}
              height={34}
              priority
            />
            <span className="hidden sm:flex items-center gap-1 text-[10px] font-semibold text-gray-400">
              <span className="rounded bg-gray-100 px-1.5 py-0.5 text-gray-500">BETA</span>
              <span>1.0.1</span>
            </span>
          </Link>

          {/* subtle divider like the screenshot */}
          <span className="hidden h-7 w-px bg-gray-200 sm:block" />
        </div>

        {/* (optional) left nav — light, tidy */}
        <nav className="hidden min-w-max items-center gap-6 text-[15px] font-medium text-gray-700 sm:flex">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <Link href="/discover" className="hover:text-gray-900">Discover</Link>
          <Link href="/features" className="hover:text-gray-900">Features</Link>
          <Link href="/pricing" className="hover:text-gray-900">Pricing</Link>
        </nav>

        {/* Center: BIG search (flex-1 ensures it expands) */}
        <div className="mx-4 flex flex-1">
          <label htmlFor="site-search" className="group relative w-full">
            <input
              id="site-search"
              type="text"
              placeholder="Search..."
              className="w-full rounded-full border border-gray-200 bg-white px-6 py-3.5 pr-14 text-[15px] text-gray-800 outline-none placeholder:text-gray-400 focus:border-gray-300 focus:ring-1 focus:ring-gray-200"
            />
            {/* right divider + icon */}
            <span className="pointer-events-none absolute right-12 top-1/2 hidden h-6 -translate-y-1/2 border-r border-gray-200 sm:block" />
            <Search className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          </label>
        </div>

        {/* Right: Actions pinned hard-right */}
        <div className="hidden flex-shrink-0 items-center gap-2 sm:flex">
          <Link
            href="https://discord.com/"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full bg-[#6B75FF] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
          >
            <Gamepad2 className="h-4 w-4" />
            Discord
          </Link>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A1B35] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
          >
            <Upload className="h-4 w-4" />
            Upload
          </Link>
          <button
            aria-label="Account"
            className="grid size-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:bg-gray-50"
          >
            <User className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile toggle (kept far-right) */}
        <button
          className="ml-2 grid size-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-700 sm:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-gray-100/80 bg-white sm:hidden">
          <div className="mx-auto flex max-w-screen-2xl flex-col gap-2 px-4 py-3">
            <nav className="grid gap-1 text-sm font-medium text-gray-700">
              <Link href="/" className="rounded px-2 py-2 hover:bg-gray-50">Home</Link>
              <Link href="/discover" className="rounded px-2 py-2 hover:bg-gray-50">Discover</Link>
              <Link href="/features" className="rounded px-2 py-2 hover:bg-gray-50">Features</Link>
              <Link href="/pricing" className="rounded px-2 py-2 hover:bg-gray-50">Pricing</Link>
            </nav>

            <div className="mt-2 flex items-center gap-2">
              <Link
                href="https://discord.com/"
                target="_blank"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#6B75FF] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Gamepad2 className="h-4 w-4" />
                Discord
              </Link>
              <Link
                href="/upload"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0A1B35] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Upload className="h-4 w-4" />
                Upload
              </Link>
              <button className="grid size-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-700">
                <User className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
