import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/data/posts";

type Props = { params: { slug: string } };

// Tells Next.js which blog URLs exist at build time
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="wrap max-w-3xl py-12">
      <Link href="/blog" className="font-semibold text-teal">Back to blog</Link>
      <h1 className="mt-4 text-4xl font-bold">{post.title}</h1>
      <p className="mt-2 text-sm text-ink/60">{post.date}</p>
      <img src={post.image} alt="" className="my-8 h-80 w-full rounded-2xl object-cover" />
      <div className="space-y-5 text-lg leading-relaxed">
        {post.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      </div>
    </article>
  );
}
