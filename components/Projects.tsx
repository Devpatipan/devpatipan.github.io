import Link from "next/link";
import FadeIn from "./FadeIn";
import Icon from "./Icon";
import { contact, type Project, type MiniProject } from "@/lib/data";

// Every project sits in the same window chrome as the hero terminal, labelled with its path.
// Text lives under the window, never on top of a screenshot.
export function Window({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl border border-fg/8 bg-deep overflow-hidden ${className}`}>
      <div className="flex items-center gap-1.5 h-8 px-3 border-b border-fg/8">
        <span className="w-2 h-2 rounded-full bg-fg/15" />
        <span className="w-2 h-2 rounded-full bg-fg/15" />
        <span className="w-2 h-2 rounded-full bg-fg/15" />
        <span className="ml-auto min-w-0 truncate font-mono text-[11px] text-fg-3">{label}</span>
      </div>
      {children}
    </div>
  );
}

function Visual({ p }: { p: Project }) {
  if (p.cover && p.phone)
    return (
      <div className="h-full flex items-end justify-center pt-5">
        <div className="w-32 h-full rounded-t-[20px] border-4 border-b-0 border-raised overflow-hidden">
          <img src={p.cover} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
        </div>
      </div>
    );
  if (p.cover) return <img src={p.cover} alt="" loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-500 ease-(--ease-out) group-hover:scale-[1.02]" />;
  return <div className="h-full flex items-center justify-center">{p.logo && <img src={p.logo} alt="" className="w-20 h-20 rounded-2xl object-contain" />}</div>;
}

const Tags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-wrap gap-1.5">{tags.map(t => <span key={t} className="px-2 py-0.5 rounded bg-raised text-fg-2 text-xs">{t}</span>)}</div>
);
const Meta = ({ p }: { p: Project }) => (
  <p className="flex items-center gap-2 text-xs"><span className="px-1.5 py-0.5 rounded bg-raised font-mono text-fg-2">{p.badge}</span><span className="text-fg-3">{p.period}</span></p>
);
const cardCls = "group h-full flex flex-col rounded-2xl border border-fg/8 bg-card p-3 transition-colors duration-150 hover:border-fg/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint";

export default function Projects({ projects, miniProjects }: { projects: Project[]; miniProjects: MiniProject[] }) {
  const [lead, ...rest] = projects;
  return (
    <>
      {/* the current job gets the full width */}
      <FadeIn>
        <Link href={`/projects/${lead.slug}/`} className={`${cardCls} lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-center gap-8`}>
          <Window label={`~/projects/${lead.slug}`}><div className="aspect-[16/10]"><Visual p={lead} /></div></Window>
          <div className="px-3 pt-5 pb-3 lg:p-0 lg:pr-6">
            <Meta p={lead} />
            <h3 className="mt-3 text-3xl font-medium text-fg">{lead.title}</h3>
            <p className="mt-1 text-fg-2">{lead.subtitle}</p>
            <ul className="mt-5 space-y-2 text-sm text-fg-2">
              {lead.highlights.slice(0, 3).map(h => <li key={h} className="flex items-start gap-3"><span aria-hidden className="mt-2 w-1 h-1 rounded-full bg-fg-3 shrink-0" />{h}</li>)}
            </ul>
            <div className="mt-6"><Tags tags={lead.tags.slice(0, 5)} /></div>
            <p className="mt-6 text-sm text-mint">ดูรายละเอียด <span aria-hidden className="inline-block transition-transform duration-150 group-hover:translate-x-1">→</span></p>
          </div>
        </Link>
      </FadeIn>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {rest.map((p, i) => (
          <FadeIn key={p.slug} delay={Math.min(i, 5) * 0.05} className="h-full">
            <Link href={`/projects/${p.slug}/`} className={cardCls}>
              <Window label={`~/projects/${p.slug}`}><div className="aspect-[16/10]"><Visual p={p} /></div></Window>
              <div className="flex-1 flex flex-col px-2 pt-4 pb-2">
                <Meta p={p} />
                <h3 className="mt-3 text-lg font-medium text-fg">{p.title}</h3>
                <p className="text-sm text-fg-2 line-clamp-1">{p.subtitle}</p>
                <div className="mt-auto pt-4 flex items-end justify-between gap-3">
                  <Tags tags={p.tags.slice(0, 3)} />
                  <span aria-hidden className="shrink-0 text-fg-3 transition-[color,transform] duration-150 group-hover:text-mint group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
        {/* sixth tile: the smaller works, listed like `ls` inside the window */}
        <FadeIn delay={0.25} className="h-full">
          <a href="#other-work" className={cardCls}>
            <Window label="~/projects/misc">
              <ul className="aspect-[16/10] p-4 font-mono text-xs leading-6 text-fg-2 overflow-hidden">
                {miniProjects.slice(0, 6).map(m => <li key={m.title} className="truncate"><span className="text-fg-3">-</span> {m.title}</li>)}
                {miniProjects.length > 6 && <li className="text-fg-3">+ อีก {miniProjects.length - 6} ชิ้น</li>}
              </ul>
            </Window>
            <div className="flex-1 flex flex-col px-2 pt-4 pb-2">
              <h3 className="text-lg font-medium text-fg">งานอื่น ๆ</h3>
              <p className="text-sm text-fg-2">อีก {miniProjects.length} ชิ้น ทั้ง desktop, IoT และเว็บ</p>
              <p className="mt-auto pt-4 text-sm text-mint">ดูทั้งหมด <span aria-hidden className="inline-block transition-transform duration-150 group-hover:translate-x-1">↓</span></p>
            </div>
          </a>
        </FadeIn>
      </div>

      {/* other work: a plain table, private repos say so instead of a dead link */}
      <div id="other-work" className="flex items-baseline justify-between mt-20 mb-4 scroll-mt-24">
        <h3 className="text-xl font-medium text-fg">งานอื่น ๆ</h3>
        <a href={contact.github} target="_blank" rel="noreferrer" className="text-sm text-fg-2 hover:text-fg transition-colors">GitHub ทั้งหมด ↗</a>
      </div>
      <ul className="border-t border-fg/8">
        {miniProjects.map(m => {
          const row = (
            <>
              <span className="font-medium text-fg">{m.title}</span>
              <span className="text-sm text-fg-2 md:line-clamp-1">{m.desc}</span>
              <span className="flex items-center gap-3 md:justify-end">
                <span className="font-mono text-xs text-fg-3">{m.tags[0]}</span>
                {m.link
                  ? <span className="inline-flex items-center gap-1 text-xs text-fg-2 group-hover:text-mint transition-colors"><Icon name="github" className="w-3.5 h-3.5" />↗</span>
                  : <span className="font-mono text-xs text-fg-3">private</span>}
              </span>
            </>
          );
          const cls = "grid md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_11rem] gap-x-6 gap-y-1 md:items-center py-4 md:px-3 border-b border-fg/8";
          return (
            <li key={m.title}>
              {m.link
                ? <a href={m.link} target="_blank" rel="noreferrer" className={`${cls} group rounded transition-colors duration-150 hover:bg-fg/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint`}>{row}</a>
                : <div className={cls}>{row}</div>}
            </li>
          );
        })}
      </ul>
    </>
  );
}
