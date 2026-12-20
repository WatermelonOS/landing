import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { ComponentType } from "react";

export const GROUPS = ["Start here", "Sign-in and accounts", "Keys and secrets", "Billing and usage", "GitHub", "Agents", "Workspaces"] as const;
export type Group = (typeof GROUPS)[number];

export type PostMeta = {
  title: string;
  summary: string;
  group: Group;
  /** Order within the group. */
  order: number;
  /** The capability in docs/specs.md this post explains, if any. */
  capability?: string;
  /** The OpenSpec change that built it. */
  change?: string;
  date: string;
  minutes: number;
};
export type Post = PostMeta & { slug: string };

const DIR = join(process.cwd(), "content", "how-it-works");

export function postSlugs(): string[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.slice(0, -".mdx".length));
}

export async function loadPost(slug: string): Promise<{ meta: Post; Body: ComponentType } | null> {
  if (!postSlugs().includes(slug)) return null;
  const mod = await import(`@/content/how-it-works/${slug}.mdx`);
  return { meta: { ...(mod.meta as PostMeta), slug }, Body: mod.default };
}

/** Sorted by group, then order. Only published posts exist as files, so unbuilt capabilities never show up. */
export async function allPosts(): Promise<Post[]> {
  const loaded = await Promise.all(postSlugs().map(loadPost));
  return loaded
    .flatMap((p) => (p ? [p.meta] : []))
    .sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.order - b.order);
}

export function groupPosts(posts: Post[]): { group: Group; posts: Post[] }[] {
  return GROUPS.map((group) => ({ group, posts: posts.filter((p) => p.group === group) })).filter((g) => g.posts.length);
}
