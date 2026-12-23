import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/lib/data";
import { projectImage, projectSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) return {};
  const title = `${p.title} — ${p.subtitle}`;
  return {
    title,
    description: p.desc,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: { title, description: p.desc, images: [projectImage(p)] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex(x => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <main className="pt-28 pb-20 px-6">
      <JsonLd data={projectSchema(p)} />
      <article className="max-w-[860px] mx-auto">
        <Link href="/#projects" className="text-sm text-fg-2 hover:text-fg transition-colors">← ผลงานทั้งหมด</Link>

        <p className="mt-8 font-mono text-sm text-fg-3">~/projects/{p.slug}</p>
        <div className="flex items-center gap-4 mt-3">
          {p.logo && <img src={p.logo} alt="" className="w-14 h-14 rounded-xl object-contain" />}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-1.5 py-0.5 rounded bg-raised font-mono text-xs text-fg-2">{p.badge}</span>
              <span className="text-xs text-fg-3">{p.period}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-medium text-fg">{p.title}</h1>
          </div>
        </div>
        <p className="text-lg text-fg-2 mt-2">{p.subtitle}</p>
        <p className="text-fg-2 leading-7 mt-4">{p.desc}</p>

        <dl className="grid sm:grid-cols-2 gap-4 mt-8 text-sm">
          <div className="bg-card rounded-xl p-4 border border-fg/8"><dt className="text-fg-3 mb-1">บทบาท</dt><dd className="text-fg">{p.role}</dd></div>
          <div className="bg-card rounded-xl p-4 border border-fg/8">
            <dt className="text-fg-3 mb-1">ซอร์สโค้ด</dt>
            <dd className="text-fg">{p.repo ? <a href={p.repo} target="_blank" rel="noreferrer" className="text-mint hover:underline">GitHub Repository →</a> : (p.note ?? "—")}</dd>
          </div>
        </dl>

        <h2 className="text-xl font-medium mt-12 mb-4">สิ่งที่ผมทำ</h2>
        <ul className="space-y-2 text-fg-2">
          {p.highlights.map(h => <li key={h} className="flex items-start gap-3"><span aria-hidden className="mt-3 w-1 h-1 rounded-full bg-fg-3 shrink-0" />{h}</li>)}
        </ul>

        <h2 className="text-xl font-medium mt-12 mb-4">เทคโนโลยี</h2>
        <div className="flex flex-wrap gap-2">
          {p.tags.map(t => <span key={t} className="bg-raised text-fg-2 px-3 py-1 rounded-md text-sm">{t}</span>)}
        </div>

        {p.images && (
          <>
            <h2 className="text-xl font-medium mt-12 mb-4">ภาพหน้าจอ</h2>
            <Gallery images={p.images} variant="large" />
          </>
        )}
        {p.repo && p.note && <p className="text-sm text-fg-3 mt-8">{p.note}</p>}

        <Link href={`/projects/${next.slug}/`} className="group block mt-16 p-6 rounded-2xl border border-fg/8 bg-card hover:border-fg/20 transition-colors duration-150">
          <span className="text-xs text-fg-3">ผลงานถัดไป</span>
          <span className="block mt-1 text-lg font-medium text-fg">{next.title} — {next.subtitle} →</span>
        </Link>
      </article>
    </main>
  );
}
