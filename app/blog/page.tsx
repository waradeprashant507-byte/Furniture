import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { posts } from "@/data/posts";

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Blog" subtitle="Ideas for choosing and styling furniture." />
      <div className="wrap grid gap-6 py-10 md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="overflow-hidden rounded-2xl bg-white transition hover:shadow-lg">
            <img src={post.image} alt="" className="h-48 w-full object-cover" />
            <div className="p-5">
              <p className="text-xs text-ink/60">{post.date}</p>
              <h2 className="mt-1 text-lg font-bold">{post.title}</h2>
              <p className="mt-2 text-sm text-ink/70">{post.excerpt}</p>
              <span className="mt-3 inline-block font-semibold text-teal">Read post</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
