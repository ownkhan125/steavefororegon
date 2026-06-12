import { notFound } from "next/navigation";
import {
  posts,
  getPostBySlug,
  getAdjacentPosts,
  getRelatedPosts,
  FORMATS,
  getCategoryLabel,
} from "@/lib/social-posts";
import { brand } from "@/lib/content";
import SocialDetailHero from "@/sections/social/social-detail-hero";
import SocialDetailViewer from "@/sections/social/social-detail-viewer";
import SocialPrevNext from "@/sections/social/social-prev-next";
import SocialRelated from "@/sections/social/social-related";

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: `Creative not found · ${brand.name}` };
  }
  const format = FORMATS[post.format];
  return {
    title: `${post.title} · ${format.label} creative · ${brand.name}`,
    description: post.description,
  };
}

export default async function SocialPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(slug);
  const related = getRelatedPosts(slug, 3);

  return (
    <>
      <SocialDetailHero post={post} />
      <SocialDetailViewer post={post} />
      <SocialPrevNext prev={prev} next={next} />
      <SocialRelated posts={related} />
    </>
  );
}
