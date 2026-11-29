"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";

const faqs = [
  { q: "How long does delivery take?", a: "Most items arrive in 5 to 10 working days. Made-to-order sofas take up to 4 weeks." },
  { q: "Can I return a piece?", a: "Yes. You can return unused items within 14 days of delivery." },
  { q: "Do you offer assembly?", a: "Free assembly is included for sofas and tables in major cities." },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageHeader title="FAQ" subtitle="Quick answers about orders and delivery." />
      <div className="wrap max-w-3xl space-y-3 py-12">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.q} className="rounded-2xl bg-white ring-1 ring-ink/10">
              <button onClick={() => setOpenIndex(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full justify-between p-5 text-left font-semibold">
                <span>{item.q}</span>
                <span>{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && <p className="px-5 pb-5 text-ink/70">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </>
  );
}
