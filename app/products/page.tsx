"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const categories = ["All", "Sofas", "Tables", "Seating"] as const;
type SortOrder = "featured" | "low" | "high";

export default function ProductsPage() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [sort, setSort] = useState<SortOrder>("featured");

  let visible = products.filter((p) => category === "All" || p.category === category);
  if (sort === "low") visible = [...visible].sort((a, b) => a.price - b.price);
  if (sort === "high") visible = [...visible].sort((a, b) => b.price - a.price);

  return (
    <>
      <PageHeader title="Shop" subtitle="Filter by type and sort by price." />
      <div className="wrap py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  category === c ? "bg-red text-white" : "bg-white ring-1 ring-ink/10 hover:ring-teal"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortOrder)} className="rounded-full bg-white px-4 py-2 text-sm ring-1 ring-ink/10">
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
         {visible.map((p) => (
         <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
