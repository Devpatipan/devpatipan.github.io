import type { Metadata } from "next";
import { contact, posts } from "./data";

// Public URL of the deployed site (GitHub Pages project path). Used for sitemap and JSON-LD, which need absolute URLs.
export const SITE_URL = "https://devpatipan.github.io";

export const person = {
  "@type": "Person",
  name: "Patipan Rueangyong",
  alternateName: "ปฏิภาณ เรืองยงค์",
  url: `${SITE_URL}/`,
};

// Home page: who this site is about.
export const personSchema = {
  "@context": "https://schema.org",
  ...person,
  jobTitle: "Frontend / Mobile / Full-Stack Developer",
  image: `${SITE_URL}/profile.jpg`,
  sameAs: [contact.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Surindra Rajabhat University" },
  knowsAbout: ["Next.js", "React", "TypeScript", "Kotlin", "Jetpack Compose", "Rust", "Supabase"],
};

const post = (slug: string) => {
  const p = posts.find(x => x.slug === slug);
  if (!p) throw new Error(`unknown post ${slug}`);
  return p;
};

// Blog post metadata comes from `posts` in lib/data.ts so title/description live in one place.
export function postMetadata(slug: string): Metadata {
  const { title, desc } = post(slug);
  return {
    title,
    description: desc,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: { type: "article", title, description: desc },
  };
}

export function postSchema(slug: string) {
  const { title, desc } = post(slug);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: desc,
    inLanguage: "th",
    url: `${SITE_URL}/blog/${slug}/`,
    author: person,
  };
}
