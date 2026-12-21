'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { posts, projects, contact } from '@/lib/data';

// End of every post: the project it is about, the next read, and a way to reach me.
// The blog layout is shared by all posts, so the current post comes from the URL.
export default function PostFooter() {
  const slug = usePathname().split('/').filter(Boolean).pop();
  const i = posts.findIndex(p => p.slug === slug);
  if (i < 0) return null;
  const project = projects.find(p => p.slug === posts[i].project);
  const newer = posts[i - 1], older = posts[i + 1];

  return (
    <footer className="mt-16 pt-10 border-t border-fg/8 space-y-10">
      {project && (
        <div>
          <p className="font-mono text-sm text-fg-3">~/projects/{project.slug}</p>
          <Link href={`/projects/${project.slug}/`} className="mt-3 flex items-center gap-4 rounded-2xl border border-fg/8 bg-card p-5 transition-colors duration-150 hover:border-fg/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
            {project.logo && <img src={project.logo} alt="" className="w-12 h-12 rounded-lg object-contain shrink-0" />}
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-fg">{project.title}</span>
              <span className="block text-sm text-fg-2 line-clamp-1">{project.subtitle}</span>
            </span>
            <span className="shrink-0 text-sm text-mint"><span className="hidden sm:inline">ดูผลงาน </span>→</span>
          </Link>
        </div>
      )}

      {(older || newer) && (
        <nav aria-label="บทความอื่น" className="grid sm:grid-cols-2 gap-4">
          {[older && { post: older, label: '← ก่อนหน้า' }, newer && { post: newer, label: 'ถัดไป →' }].map((n, k) => n
            ? <Link key={n.post.slug} href={`/blog/${n.post.slug}/`} className={`rounded-2xl border border-fg/8 p-5 transition-colors duration-150 hover:border-fg/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint ${k ? 'sm:text-right' : ''}`}>
                <span className="block text-sm text-fg-3">{n.label}</span>
                <span className="mt-1 block font-medium leading-snug text-fg">{n.post.title}</span>
              </Link>
            : <span key={k} className="hidden sm:block" />)}
        </nav>
      )}

      <p className="text-fg-2">
        เปิดรับงานฟรีแลนซ์ ถ้าอยากได้ระบบแบบในบทความนี้ หรือมีงานอื่นอยากให้ช่วย คุยกันได้ที่{' '}
        <a href={`mailto:${contact.email}`} className="text-mint hover:text-mint/80 transition-colors">{contact.email}</a>
        {' '}หรือ <Link href="/#contact" className="text-mint hover:text-mint/80 transition-colors">ช่องทางอื่น</Link>
      </p>
    </footer>
  );
}
