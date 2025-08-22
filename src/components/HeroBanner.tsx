"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  animate,
  type MotionValue,
} from "framer-motion";
import {
  Box,
  Tag,
  Users,
  Download,
  Headphones,
  Heart,
  Star,
  Search,
  Upload,
  ShoppingCart,
  Layers,
} from "lucide-react";

/* ------------------------------
   Media query: detect mobile
------------------------------- */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 640); // Tailwind sm breakpoint
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return isMobile;
}

/* ------------------------------
   Typewriter Component
------------------------------- */
function TypewriterText({
  phrases,
  typingSpeed = 70,
  deleteSpeed = 40,
  pauseAtEnd = 1500,
  loop = true,
}: {
  phrases: string[];
  typingSpeed?: number;
  deleteSpeed?: number;
  pauseAtEnd?: number;
  loop?: boolean;
}) {
  const list = useMemo(() => phrases.filter(Boolean), [phrases]);
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (!list.length) return;
    const full = list[i % list.length];

    const step = () => {
      if (!del) {
        const next = full.slice(0, text.length + 1);
        setText(next);
        if (next === full) {
          const t = setTimeout(() => setDel(true), pauseAtEnd);
          return () => clearTimeout(t);
        }
      } else {
        const next = full.slice(0, Math.max(0, text.length - 1));
        setText(next);
        if (next.length === 0) {
          if (!loop && i + 1 >= list.length) return;
          setDel(false);
          setI((v) => v + 1);
          return;
        }
      }
    };

    const t = setTimeout(step, del ? deleteSpeed : typingSpeed);
    return () => clearTimeout(t);
  }, [text, del, i, list, typingSpeed, deleteSpeed, pauseAtEnd, loop]);

  return (
    <span className="inline-block text-center leading-tight">
      {text.split("\n").map((line, idx, arr) => (
        <span key={idx} className="block h-[1.6em]">
          {line}
          {idx === arr.length - 1 && (
            <span className="ml-1 inline-block h-[0.9em] w-[2px] bg-black animate-pulse align-[-0.1em]" />
          )}
        </span>
      ))}
    </span>
  );
}

/* ------------------------------
   Tooltip with Solid Background
------------------------------- */
type Placement = "top" | "bottom" | "left" | "right";

function TooltipChip({
  children,
  title,
  desc,
  delay = 0,
  duration = 6,
  scrollX,
  scrollY,
  placement = "bottom",
  isMobile,
}: {
  children: React.ReactNode;
  title: string;
  desc: string;
  delay?: number;
  duration?: number;
  scrollX: MotionValue<string>;
  scrollY: MotionValue<string>;
  placement?: Placement;
  isMobile?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const posClasses =
    placement === "bottom"
      ? "left-1/2 top-full -translate-x-1/2 mt-3"
      : placement === "top"
      ? "left-1/2 bottom-full -translate-x-1/2 mb-3"
      : placement === "left"
      ? "right-full top-1/2 -translate-y-1/2 mr-3"
      : "left-full top-1/2 -translate-y-1/2 ml-3";

  return (
    <motion.div
      className="absolute z-[30]"
      style={{ left: scrollX, top: scrollY, willChange: "transform" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <motion.button
        type="button"
        initial={{ y: 0 }}
        animate={{ y: [-6, 6, -6] }}
        transition={{
          duration,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          delay,
        }}
        className={`grid place-items-center rounded-full bg-white shadow-md border border-gray-200 ${
          isMobile ? "size-10" : "size-14 sm:size-16"
        }`}
        aria-label={title}
      >
        {children}
      </motion.button>

      {/* Hide tooltip panel on mobile for a cleaner layout */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={open ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className={`absolute ${posClasses} z-[40] pointer-events-none`}
        >
          <div className="relative rounded-2xl bg-white border border-gray-200 shadow-2xl shadow-black/20 px-5 py-4 sm:px-6 sm:py-5 w-[260px] sm:w-[320px]">
            <div className="flex items-start gap-3">
              <div className="shrink-0 rounded-full p-2 bg-gray-100 ring-1 ring-gray-200">
                <div className="text-violet-600">{children}</div>
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-gray-900">{title}</div>
                <div className="mt-1 text-sm text-gray-600">{desc}</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ------------------------------
   Spotlight CTA Button (animated sweep only)
------------------------------- */
function SpotlightButton({
  href = "#explore",
  children = "Explore all products",
}: {
  href?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const sweepX = useMotionValue(-300);
  useEffect(() => {
    const controls = animate(sweepX, [-300, 420], {
      duration: 2.1,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 1.2,
    });
    return () => controls.stop();
  }, [sweepX]);

  return (
    <motion.a
      ref={ref}
      href={href}
      className={[
        "group relative inline-flex items-center justify-center",
        "rounded-full px-7 py-3.5",
        "bg-[#0A84FF] text-white",
        "shadow-[0_10px_30px_-10px_rgba(10,132,255,0.65)]",
        "ring-1 ring-inset ring-white/15",
        "transition-transform hover:brightness-110 active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
        "text-[15.5px] md:text-[16px] font-semibold tracking-wide",
        "overflow-hidden",
      ].join(" ")}
      aria-label="Explore all products"
    >
      {/* Static gloss */}
      <span
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0))",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0))",
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.35), rgba(255,255,255,0))",
        }}
      />

      {/* Passing-through diagonal sweep */}
      <motion.span
        aria-hidden
        style={{ x: sweepX }}
        className={[
          "pointer-events-none absolute -inset-y-8 -left-40 w-40",
          "rotate-12",
          "bg-gradient-to-r from-white/0 via-white/70 to-white/0",
          "blur-[10px] opacity-80",
        ].join(" ")}
      />

      {/* Slight hover highlight */}
      <span
        aria-hidden
        className={[
          "pointer-events-none absolute -inset-y-10 -left-1/3 w-1/3",
          "rotate-12 bg-gradient-to-r from-white/0 via-white/40 to-white/0",
          "opacity-0 blur-[6px] transition-opacity duration-300",
          "group-hover:opacity-90",
        ].join(" ")}
      />

      {/* Button label */}
      <span className="relative z-[1]">{children}</span>
    </motion.a>
  );
}

/* ------------------------------
   Icon item (hooks live here, not inside a loop)
------------------------------- */
type IconDef = {
  title: string;
  desc: string;
  Icon: React.ElementType;
  x: number; // 0-100 viewport %
  y: number; // 0-100 viewport %
  delay: number;
  className: string;
  placement?: Placement;
};

function FloatingIconItem({
  def,
  progress,
  isMobile,
}: {
  def: IconDef;
  progress: MotionValue<number>;
  isMobile: boolean;
}) {
  const { title, desc, Icon, x, y, delay, className, placement } = def;

  // On mobile: push icons to sides + top/bottom, away from center text
  // - If original y < 50 → top row (10%)
  // - Else → bottom row (90%)
  // - If original x < 50 → left side (15%)
  // - Else → right side (85%)
  const adjustedY = isMobile ? (y < 50 ? 10 : 90) : y;
  const adjustedX = isMobile ? (x < 50 ? 15 : 85) : x;

  const scrollX = useTransform(progress, [0, 0.85], [`${adjustedX}%`, "50%"]);
  const scrollY = useTransform(progress, [0, 0.85], [`${adjustedY}%`, "50%"]);

  // For mobile, lock tooltip placement to top/bottom to avoid covering text
  const mobilePlacement: Placement =
    adjustedY <= 20 ? "bottom" : adjustedY >= 80 ? "top" : (placement ?? "bottom");

  return (
    <TooltipChip
      title={title}
      desc={desc}
      scrollX={scrollX}
      scrollY={scrollY}
      delay={delay}
      placement={isMobile ? mobilePlacement : placement}
      isMobile={isMobile}
    >
      <Icon className={`${className} ${isMobile ? "w-4 h-4" : "w-6 h-6"}`} />
    </TooltipChip>
  );
}

/* ------------------------------
   Hero Banner
------------------------------- */
export default function HeroBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const iconsOpacity = useTransform(
    scrollYProgress,
    [0, 0.75, 0.95, 1],
    [1, 1, 0.1, 0]
  );
  const iconsScale = useTransform(
    scrollYProgress,
    [0, 0.75, 0.95, 1],
    [1, 1, 0.9, 0.85]
  );

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.8]);
  const subtitleOpacity = useTransform(
    scrollYProgress,
    [0, 0.8, 1],
    [1, 0.7, 0.5]
  );
  const ctaOpacity = useTransform(
    scrollYProgress,
    [0, 0.4, 0.9],
    [1, 0.8, 0.3]
  );

  const icons: IconDef[] = useMemo(
    () => [
      {
        title: "Community",
        desc: "Collaborate and grow with fellow creators.",
        Icon: Users,
        x: 10,
        y: 42,
        delay: 0.1,
        className: "text-violet-500",
      },
      {
        title: "Pricing",
        desc: "Flexible pricing options for creators and businesses.",
        Icon: Tag,
        x: 20,
        y: 30,
        delay: 0.6,
        className: "text-amber-500",
      },
      {
        title: "Downloads",
        desc: "Buy once, download anytime—yours forever.",
        Icon: Download,
        x: 24,
        y: 58,
        delay: 0.3,
        className: "text-cyan-600",
        placement: "bottom",
      },
      {
        title: "Favorites",
        desc: "Save items you love for quick access.",
        Icon: Heart,
        x: 7,
        y: 70,
        delay: 1,
        className: "text-rose-500",
      },
      {
        title: "Ratings",
        desc: "Trusted reviews from real buyers.",
        Icon: Star,
        x: 33,
        y: 78,
        delay: 1.3,
        className: "text-amber-400",
      },
      {
        title: "Cart",
        desc: "A smooth and secure checkout experience.",
        Icon: ShoppingCart,
        x: 90,
        y: 34,
        delay: 0.4,
        className: "text-emerald-500",
      },
      {
        title: "Search",
        desc: "Find the perfect asset instantly.",
        Icon: Search,
        x: 82,
        y: 48,
        delay: 0.8,
        className: "text-blue-600",
      },
      {
        title: "Upload",
        desc: "Publish your creations in minutes.",
        Icon: Upload,
        x: 92,
        y: 60,
        delay: 1.1,
        className: "text-emerald-600",
      },
      {
        title: "Boxes",
        desc: "Organize assets in neat collections.",
        Icon: Box,
        x: 12,
        y: 18,
        delay: 0.7,
        className: "text-violet-500",
      },
      {
        title: "Audio",
        desc: "Royalty-free sounds and music.",
        Icon: Headphones,
        x: 48,
        y: 90,
        delay: 1.2,
        className: "text-slate-700",
      },
      {
        title: "Layers",
        desc: "Non-destructive, layered resources.",
        Icon: Layers,
        x: 65,
        y: 94,
        delay: 1.5,
        className: "text-pink-500",
      },
    ],
    []
  );

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Floating Icons */}
      <motion.div
        className="absolute inset-0 z-20"
        style={{ opacity: iconsOpacity, scale: iconsScale }}
      >
        {icons.map((def) => (
          <FloatingIconItem
            key={def.title}
            def={def}
            progress={scrollYProgress}
            isMobile={isMobile}
          />
        ))}
      </motion.div>

      {/* Hero Text and CTA */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4">
        <div className="flex items-center justify-center min-h-[12rem]">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ y: titleY, opacity: titleOpacity }}
            className="text-center text-3xl font-extrabold leading-tight text-black sm:text-5xl md:text-6xl"
          >
            <TypewriterText
              phrases={[
                "Buy Once, Download\nAnytime, Keep Forever",
                "Discover, Buy, and Sell\nDigital Products",
                "Sell for Free,\nPay Only When You Earn",
                "Instant Payouts,\nFull Control, No Limits",
              ]}
            />
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          style={{ opacity: subtitleOpacity }}
          className="mt-4 max-w-2xl text-center text-base text-gray-600 md:text-lg"
        >
          Your one-stop digital platform for 3D models and digital creations.
          <br className="hidden sm:block" />
          Join our community of creators and collectors today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          style={{ opacity: ctaOpacity }}
          className="mt-8"
        >
          <SpotlightButton>Explore all products</SpotlightButton>
        </motion.div>
      </div>
    </section>
  );
}
