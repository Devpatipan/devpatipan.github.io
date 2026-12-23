import type { Metadata } from "next";
import { contact, posts, type Project } from "./data";

// Public URL of the deployed site (GitHub Pages user site). Used for sitemap and JSON-LD, which need absolute URLs.
export const SITE_URL = "https://devpatipan.github.io";

// Default share card. A page that sets its own openGraph replaces the layout's, so it has to pass this again.
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630 };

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
    openGraph: { type: "article", title, description: desc, images: [OG_IMAGE] },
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
    image: SITE_URL + OG_IMAGE.url,
    author: person,
  };
}

// Phone screenshots are portrait and get cropped badly in a share card, so those use the default image.
export const projectImage = (p: Project) => (p.cover && !p.phone ? p.cover : OG_IMAGE.url);

export function projectSchema(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": p.repo ? "SoftwareSourceCode" : "CreativeWork",
    name: p.title,
    headline: p.subtitle,
    description: p.desc,
    inLanguage: "th",
    url: `${SITE_URL}/projects/${p.slug}/`,
    image: SITE_URL + projectImage(p),
    keywords: p.tags.join(", "),
    ...(p.repo && { codeRepository: p.repo }),
    // company and team work: contributor, never claim it as solely mine
    [p.role === "ผู้พัฒนาคนเดียว" ? "creator" : "contributor"]: person,
  };
}
