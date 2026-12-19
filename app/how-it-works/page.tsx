import type { Metadata } from "next";
import { allPosts, groupPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "How Watermelon works",
  description: "The system design behind each part of Watermelon, written as it is built.",
};

export default async function Index() {
  const groups = groupPosts(await allPosts());
  return (
    <div className="post-index">
      <p className="post-eyebrow">How it works</p>
      <h1>The design behind each part, written as it is built</h1>
      <p className="post-lede">
        Every capability starts as an OpenSpec change. When one ships, its post lands here with the real flow, the data it keeps and the data it refuses to keep.
      </p>
      {groups.map((g) => (
        <section key={g.group}>
          <h2>{g.group}</h2>
          <ul className="post-cards">
            {g.posts.map((p) => (
              <li key={p.slug}>
                <a href={`/how-it-works/${p.slug}`}>
                  <strong>{p.title}</strong>
                  <span>{p.summary}</span>
                  <small>
                    {p.minutes} min read{p.capability ? ` · ${p.capability}` : ""}
                  </small>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
