import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPosts, loadPost, postSlugs } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return postSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) return {};
  return { title: `${post.meta.title} · How Watermelon works`, description: post.meta.summary };
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) notFound();
  const { meta, Body } = post;
  const all = await allPosts();
  const i = all.findIndex((p) => p.slug === slug);
  const next = all[i + 1];

  return (
    <article className="post">
      <a className="post-back" href="/how-it-works">
        ← How it works
      </a>
      <p className="post-eyebrow">{meta.group}</p>
      <h1>{meta.title}</h1>
      <p className="post-lede">{meta.summary}</p>
      <p className="post-meta">
        {meta.date} · {meta.minutes} min read
        {meta.change && (
          <>
            {" "}
            · built in <code>{meta.change}</code>
          </>
        )}
      </p>
      <div className="post-body">
        <Body />
      </div>
      {next && (
        <a className="post-next" href={`/how-it-works/${next.slug}`}>
          <small>Next</small>
          <strong>{next.title}</strong>
        </a>
      )}
    </article>
  );
}
