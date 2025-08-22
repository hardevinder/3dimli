"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Meet3DIMLI() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Content Section */}
      <div className="mx-auto grid max-w-screen-2xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:gap-12 md:py-16 lg:py-18 xl:py-20">
        {/* LEFT: Copy */}
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500"
          >
            Meet 3DIMLI
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-4xl font-extrabold leading-[1.1] text-black/90 sm:text-5xl lg:text-6xl"
          >
            Your All-in-one Digital
            <br className="hidden sm:block" />
            Commerce Platform
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg"
          >
            <span className="font-semibold text-gray-800">
              Sell 3D Models, E-books, and digital products
            </span>{" "}
            effortlessly. Manage your store, deliver products seamlessly, and
            reach a global audience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-8"
          >
            <Link
              href="/sell"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-6 py-3 text-white shadow-md transition hover:brightness-110 focus:outline-none focus-visible:ring"
            >
              Start Selling Now
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT: Video */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
          className="order-1 md:order-2"
        >
          <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-[3rem] shadow-[0_10px_35px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
            <video
              className="h-full w-full object-cover"
              src="https://media.cgvizstudio.com/cg-viz-media/images/3DIMLI%20Images/Meet-3DIMLI/3DIMLI-Creators.webm"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="3DIMLI creators overview"
            />
            {/* Caption */}
            <div className="pointer-events-none absolute bottom-5 left-6 select-none rounded-md bg-black/40 px-3 py-2 text-white backdrop-blur-sm">
              <div className="text-sm font-semibold">Nia Solé</div>
              <div className="text-xs opacity-90">Singer</div>
            </div>
            {/* Soft highlight edge */}
            <div className="pointer-events-none absolute inset-0 rounded-[3rem] ring-1 ring-white/10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
