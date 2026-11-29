"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";

const images = [1, 2, 3, 4].map((n) => `/images/room${n}.jpg`);

export default function GalleryPage() {
  const [current, setCurrent] = useState<number | null>(null);

  function step(direction: number) {
    if (current === null) return;
    setCurrent((current + direction + images.length) % images.length);
  }

  return (
    <>
      <PageHeader title="Gallery" subtitle="Our pieces in real homes. Tap a photo to enlarge." />

      <div className="wrap columns-1 gap-4 py-10 sm:columns-2">
        {images.map((src, i) => (
          <button key={src} onClick={() => setCurrent(i)} className="mb-4 block w-full overflow-hidden rounded-2xl">
            <img src={src} alt={`Living room ${i + 1}`} className="w-full transition hover:scale-105" />
          </button>
        ))}
      </div>

      {current !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4">
          <img src={images[current]} alt="" className="max-h-[85vh] rounded-xl" />
          <button onClick={() => step(-1)} className="btn absolute left-3 bg-white">Prev</button>
          <button onClick={() => step(1)} className="btn absolute right-3 bg-white">Next</button>
          <button onClick={() => setCurrent(null)} className="btn absolute right-3 top-3 bg-white">Close</button>
        </div>
      )}
    </>
  );
}
