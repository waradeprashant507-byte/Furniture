import Link from "next/link";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { posts } from "@/data/posts";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section bg-white">
        <div className="wrap">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-3xl font-bold">Popular right now</h2>
            <Link href="/products" className="font-semibold text-teal">View all</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="mb-8 text-3xl font-bold">Pick your look</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {products.slice(3, 5).map((p) => <ProductCard key={p.id} product={p} variant="overlay" />)}
        </div>
      </section>

      <section className="section bg-blush/40">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-bold">From the journal</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="rounded-2xl bg-white p-5 transition hover:shadow-lg">
                <p className="text-xs text-ink/60">{post.date}</p>
                <h3 className="mt-1 text-lg font-bold">{post.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
