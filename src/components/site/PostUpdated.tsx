import { postBySlug, formatDate } from "@/lib/posts";

/** An article's "Last updated" date, from `updated` in src/lib/posts.ts. */
export default function PostUpdated({ slug }: { slug: string }) {
  const post = postBySlug(slug);
  if (!post) throw new Error(`No post ${slug} in src/lib/posts.ts`);
  return <time dateTime={post.updated}>{formatDate(post.updated)}</time>;
}
