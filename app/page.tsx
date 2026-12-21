import Link from "next/link";
import CountUp from "@/components/CountUp";
import FadeIn from "@/components/FadeIn";
import Gallery from "@/components/Gallery";
import Projects, { Window } from "@/components/Projects";
import CopyEmail from "@/components/CopyEmail";
import SkillsGrep from "@/components/SkillsGrep";
import TerminalPrompt from "@/components/TerminalPrompt";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { personSchema } from "@/lib/seo";
import { projects, miniProjects, skills, timeline, education, stats, posts, contact } from "@/lib/data";

const btn = "inline-flex items-center gap-2 h-12 px-5 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-page";
const btnPrimary = `${btn} bg-mint text-deep hover:bg-mint/85`;
const btnSecondary = `${btn} bg-raised text-fg border border-fg/8 hover:bg-fg/10`;

// The one bright thing on the page: a terminal that prints the portrait (public/portrait-glyph.webp, drawn in code characters).
function Terminal() {
  return (
    <div className="rounded-2xl border border-fg/8 bg-card overflow-hidden">
      <div className="flex items-center gap-2 h-10 px-4 border-b border-fg/8">
        <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
        <span className="ml-auto font-mono text-xs text-fg-3">patipan@dev: ~</span>
      </div>
      <div className="p-5 font-mono text-sm leading-6">
        <p><span className="text-fg-3">$</span> <span className="text-fg-2">cat me.txt</span></p>
        {/* lighten blend drops the image's darker navy into the card colour, so it has no visible edge */}
        <img src={"/portrait-glyph.webp"} alt="ภาพปฏิภาณวาดด้วยอักขระโค้ด" width={880} height={880} className="my-3 w-full h-auto mix-blend-lighten animate-[print_0.9s_steps(28)_0.3s_both]" />
        {/* status prints once the portrait is out, then the prompt takes typed or clicked commands */}
        <div className="animate-[print_0.3s_steps(3)_1.2s_both]">
          <p><span className="text-fg-3">$</span> <span className="text-fg-2">cat status.txt</span></p>
          <p className="text-fg"><span className="text-mint">✓</span> เปิดรับงานฟรีแลนซ์ · เว็บ แอป ระบบ</p>
          <TerminalPrompt />
        </div>
      </div>
    </div>
  );
}

// Signature: every section is a folder on the dev's machine.
function SectionTitle({ path, text }: { path: string; text: string }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-sm text-fg-3">~/{path}</p>
      <h2 className="mt-2 text-3xl font-medium text-fg">{text}</h2>
    </div>
  );
}

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <JsonLd data={personSchema} />
      {/* Hero */}
      <header className="min-h-svh flex items-center pt-24 pb-16 md:pt-16 md:pb-0">
        <div className="w-full max-w-[1100px] mx-auto px-6 grid md:grid-cols-[1fr_minmax(0,440px)] gap-12 items-center">
          <div>
            <p className="text-fg-2">สวัสดีครับ ผมชื่อ</p>
            <h1 className="mt-3 text-[40px] md:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] text-fg">Patipan Rueangyong</h1>
            <p className="mt-3 text-lg text-fg-2">ปฏิภาณ เรืองยงค์</p>
            <p className="mt-6 font-mono text-sm text-fg-3">Frontend · Mobile · Full-Stack Developer</p>
            <p className="mt-3 max-w-[36rem] text-fg-2 leading-7">
              นักศึกษาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยราชภัฏสุรินทร์
              ทำงานจริงทั้งเว็บบริษัทด้วย Next.js, แอป Android บน Google Play และเครื่องมือ open source
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={btnPrimary}>ดูผลงาน</a>
              <a href="#contact" className={btnSecondary}>ติดต่อผม</a>
            </div>
          </div>
          {/* no FadeIn here: the portrait is the first big paint, keep it visible before JS loads */}
          <Terminal />
        </div>
      </header>

      {/* Stats */}
      <section className="py-12 border-y border-fg/8 bg-deep">
        <div className="max-w-[1100px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-medium text-fg tabular-nums"><CountUp to={s.value} duration={1.5} suffix={s.suffix} /></div>
              <p className="mt-1 text-sm text-fg-3">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About — photo with quick facts, a one-line statement, then how I work */}
      <section id="about" className="py-24 px-6 scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="about" text="เกี่ยวกับผม" />
          <FadeIn className="grid md:grid-cols-[260px_1fr] gap-10 md:gap-16 items-start">
            <div>
              <img src={"/profile.jpg"} alt="ปฏิภาณ เรืองยงค์" width={520} height={650} className="w-full max-w-[260px] aspect-[4/5] object-cover object-top rounded-2xl border border-fg/8" />
              <dl className="mt-6 space-y-3 text-sm">
                {[
                  ["ตอนนี้", `${timeline[0].title} · ${timeline[0].company}`],
                  ["เรียน", `วิทยาการคอมพิวเตอร์ มรภ.สุรินทร์`],
                  ["รับงาน", "ฟรีแลนซ์ เว็บ แอป และระบบหลังบ้าน"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[4.5rem_1fr] gap-3">
                    <dt className="font-mono text-fg-3">{k}</dt>
                    <dd className="text-fg-2">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="text-2xl md:text-[28px] leading-snug">
                <span className="text-fg">ผมชอบสร้างของที่คนใช้งานได้จริง</span>{" "}
                <span className="text-fg-2">ตอนนี้ทำ frontend ให้เว็บเช่า Cloud PC ด้วย Next.js เคยแก้ระบบชำระเงินของแอปบน Google Play และทำเครื่องมือ open source ของตัวเอง</span>
              </p>
              <ol className="mt-12 grid sm:grid-cols-3 gap-8 border-t border-fg/8 pt-8">
                {[
                  { title: "Frontend / Full-Stack", desc: "Next.js, React, TypeScript, Tailwind ตั้งแต่หน้า landing ระบบสมาชิก จนถึงระบบเติมเงินในงานจริง" },
                  { title: "Mobile & IoT", desc: "Kotlin + Jetpack Compose และ Expo เชื่อมอุปกรณ์ ESP32 ผ่าน Supabase แบบ real-time" },
                  { title: "แก้ปัญหาให้จบ", desc: "ระบบชำระเงินที่กันรายการซ้ำ มีเทสต์ครอบคลุม และออกแบบโดยคิดเรื่องความปลอดภัยก่อน" },
                ].map((c, i) => (
                  <li key={c.title}>
                    <p className="font-mono text-sm text-fg-3">0{i + 1}</p>
                    <h3 className="mt-2 font-medium text-fg">{c.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-fg-2">{c.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6 bg-deep scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="skills" text="ทักษะ" />
          <SkillsGrep skills={skills} projects={projects} miniProjects={miniProjects} />
        </div>
      </section>

      {/* Projects — window cards + other work table (see components/Projects.tsx) */}
      <section id="projects" className="py-24 px-6 scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="projects" text="ผลงาน" />
          <Projects projects={projects} miniProjects={miniProjects} />
        </div>
      </section>

      {/* Experience — the current job as a full card, earlier roles as résumé rows; each links to the project it produced */}
      <section id="experience" className="py-24 px-6 bg-deep scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="experience" text="ประสบการณ์" />
          {timeline.map((t, i) => {
            const p = projects.find(p => p.slug === t.slug);
            const body = (
              <div>
                <h3 className={`${i === 0 ? "text-2xl" : "text-lg"} font-medium text-fg`}>{t.title}</h3>
                <p className="mt-1 text-fg-2">{t.company}</p>
                <ul className="mt-4 space-y-2 text-sm text-fg-2 max-w-[640px]">
                  {t.items.map(item => <li key={item} className="flex items-start gap-3"><span aria-hidden className="mt-2 w-1 h-1 rounded-full bg-fg-3 shrink-0" />{item}</li>)}
                </ul>
                {t.images && <Gallery images={t.images.map((src, j) => ({ src, alt: `${t.company} ${j + 1}` }))} />}
                {p && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                    <div className="flex flex-wrap gap-1.5">{p.tags.slice(0, 4).map(tag => <span key={tag} className="px-2 py-0.5 rounded bg-raised text-fg-2 text-xs">{tag}</span>)}</div>
                    <Link href={`/projects/${p.slug}/`} className="text-sm text-mint hover:text-mint/80 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">ดูผลงาน {p.title} →</Link>
                  </div>
                )}
              </div>
            );
            const date = (
              <div className="font-mono text-sm text-fg-3">
                {i === 0 && <p className="flex items-center gap-2 mb-1 text-mint"><span aria-hidden className="w-1.5 h-1.5 rounded-full bg-mint" />ทำงานอยู่</p>}
                {t.year}
              </div>
            );
            const grid = "grid md:grid-cols-[200px_1fr] gap-3 md:gap-8";
            return i === 0
              ? <FadeIn key={t.company}><div className={`${grid} rounded-2xl border border-fg/8 bg-card p-6 md:p-8 mb-4`}>{date}{body}</div></FadeIn>
              : <FadeIn key={t.company} delay={Math.min(i, 4) * 0.05}><div className={`${grid} px-6 md:px-8 py-8 border-b border-fg/8`}>{date}{body}</div></FadeIn>;
          })}
          {/* education sits apart from jobs, on the same columns */}
          <div className="grid md:grid-cols-[200px_1fr] gap-3 md:gap-8 px-6 md:px-8 py-8">
            <p className="font-mono text-sm text-fg-3">{education.year}</p>
            <div>
              <p className="text-sm text-fg-3">การศึกษา</p>
              <p className="mt-1 text-fg">{education.field}</p>
              <p className="text-fg-2">{education.school}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="py-24 px-6 scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="blog" text="บทความ" />
          {/* a listing, not cards: scans fast and grows with every new post */}
          <ul className="border-t border-fg/8">
            {posts.map((post, i) => {
              const p = projects.find(p => p.slug === post.project);
              return (
                <li key={post.slug}>
                  <FadeIn delay={Math.min(i, 4) * 0.05}>
                    <Link href={`/blog/${post.slug}/`} className="group grid md:grid-cols-[140px_1fr_auto] gap-2 md:gap-8 py-6 md:px-4 border-b border-fg/8 transition-colors duration-150 hover:bg-fg/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint rounded">
                      <p className="font-mono text-sm text-fg-3 md:pt-1">{post.date}</p>
                      <div className="min-w-0">
                        <h3 className="text-lg font-medium leading-snug text-fg">{post.title}</h3>
                        <p className="mt-1 text-sm text-fg-2 line-clamp-2 md:line-clamp-1">{post.desc}</p>
                        <p className="mt-3 font-mono text-xs text-fg-3">{post.tag}{p && <> · เบื้องหลัง {p.title}</>}</p>
                      </div>
                      <span aria-hidden className="hidden md:block pt-1 text-sm text-fg-3 group-hover:text-mint transition-colors">อ่าน →</span>
                    </Link>
                  </FadeIn>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Contact — mirrors the hero: the ask on the left, a contact.txt window on the right */}
      <section id="contact" className="py-24 px-6 bg-deep scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="contact" text="ติดต่อ" />
          <div className="grid md:grid-cols-[1fr_minmax(0,440px)] gap-10 md:gap-16 items-center">
            <FadeIn>
              <p className="text-3xl md:text-4xl font-medium leading-tight text-fg">เปิดรับงานฟรีแลนซ์<br />และโอกาสร่วมงานใหม่ ๆ</p>
              <p className="mt-4 max-w-[34rem] text-fg-2 leading-7">รับทั้งงานเป็นโปรเจกต์และงานต่อเนื่อง เล่าสิ่งที่อยากได้มาทางอีเมลได้เลยครับ</p>
              {/* what I take on: each line is backed by a project on this page */}
              <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-4 max-w-[36rem]">
                {[
                  ["เว็บไซต์และเว็บแอป", "Next.js, React, ระบบสมาชิก"],
                  ["แอปมือถือ", "Android (Kotlin), Expo"],
                  ["ระบบหลังบ้านและชำระเงิน", "API, ฐานข้อมูล, Omise"],
                  ["เครื่องมือ desktop และงานอัตโนมัติ", "Tauri, Electron, Python"],
                ].map(([t, d]) => (
                  <li key={t} className="border-l border-fg/12 pl-4">
                    <p className="text-sm font-medium text-fg">{t}</p>
                    <p className="font-mono text-xs text-fg-3 mt-1">{d}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${contact.email}`} className={btnPrimary}><Icon name="mail" className="w-[18px] h-[18px]" />ส่ง Email หาผม</a>
                <CopyEmail email={contact.email} className={btnSecondary} />
              </div>
            </FadeIn>
            <FadeIn delay={0.05}>
              <Window label="~/contact.txt">
                <ul className="p-2 font-mono text-sm">
                  {([
                    { icon: "mail", key: "email", value: contact.email, href: `mailto:${contact.email}` },
                    { icon: "call", key: "phone", value: contact.phone, href: `tel:${contact.phone.replaceAll("-", "")}` },
                    { icon: "github", key: "github", value: `${contact.githubName} ↗`, href: contact.github },
                  ] as const).map(c => (
                    <li key={c.key}>
                      <a href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="grid grid-cols-[1.25rem_4rem_1fr] items-center gap-3 px-3 py-3 rounded-lg transition-colors duration-150 hover:bg-fg/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
                        <Icon name={c.icon} className="w-4 h-4 text-fg-3" />
                        <span className="text-fg-3">{c.key}</span>
                        <span className="min-w-0 truncate font-sans text-fg">{c.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Window>
            </FadeIn>
          </div>
        </div>
      </section>
    </main>
  );
}
