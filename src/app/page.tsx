// src/app/page.tsx
import HeroBanner from "@/components/HeroBanner";
import Meet3DIMLI from "@/components/Meet3DIMLI";

export default function Page() {
  return (
    <main className="flex flex-col w-full">
      {/* Top hero section */}
      <section id="hero">
        <HeroBanner />
      </section>

      {/* Meet 3DIMLI section */}
      <section id="meet-3dimli" className="mt-0">
        <Meet3DIMLI />
      </section>
    </main>
  );
}
