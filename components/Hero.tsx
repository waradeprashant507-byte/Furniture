"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const scenes = [
  { name: "Teal living", image: "/images/room4.jpg" },
  { name: "Warm lounge", image: "/images/room1.jpg" },
  { name: "Classic grey", image: "/images/room3.jpg" },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  // Change the image every 2 seconds, automatically.
  // Depending on `active` restarts the timer after a manual click,
  // so the next change is always 2 seconds after the last one.
  useEffect(() => {
    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % scenes.length);
    }, 2000);

    return () => clearTimeout(timer);
  }, [active]);

  return (
    <section className="wrap grid items-center gap-10 py-10 lg:grid-cols-5 lg:py-16">
      <div className="lg:col-span-2">
        <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl">
          Sofas you will <span className="text-red-600">actually sit on.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg text-ink/70">
          Velvet, linen and solid wood pieces for living rooms that get used every day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/products" className="btn-primary">Shop sofas</Link>
          <Link href="/gallery" className="btn-ghost">See real rooms</Link>
        </div>

        <div className="mt-10 flex gap-3">
          {scenes.map((scene, i) => (
            <button
              key={scene.name}
              onClick={() => setActive(i)}
              className={`group overflow-hidden rounded-2xl text-left transition ${
                active === i ? "ring-2 ring-teal ring-offset-2" : "opacity-70 hover:opacity-100"
              }`}
            >
              <img src={scene.image} alt="" className="h-16 w-24 object-cover transition group-hover:scale-110" />
              <span className="block px-2 py-1 text-xs font-semibold">{scene.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* All images are stacked; only the active one is visible (fade effect) */}
      <div className="relative h-[360px] overflow-hidden rounded-[2rem] sm:h-[480px] lg:col-span-3">
        {scenes.map((scene, i) => (
          <img
            key={scene.image}
            src={scene.image}
            alt={scene.name}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </section>
  );
}