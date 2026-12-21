'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { projects, contact } from '@/lib/data';

// The hero terminal's last line: a prompt you can actually type in, plus clickable commands for people who won't.
// Also greets whoever opens DevTools, with a hire() shortcut.
const SECTIONS = ['about', 'skills', 'projects', 'experience', 'blog', 'contact'];
const SUGGEST = ['help', 'ls projects', 'whoami', 'contact'];
const KEEP = 4; // output lines kept, so the hero doesn't grow and push the layout

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function TerminalPrompt() {
  const router = useRouter();
  const [lines, setLines] = useState<ReactNode[]>([]);
  const [value, setValue] = useState('');
  const last = useRef('');

  useEffect(() => {
    console.log('%c~/patipan', 'font:600 16px monospace;color:#29ffb8');
    console.log('%cเปิด DevTools ดูด้วย แสดงว่าเป็นสายเดียวกัน\nเว็บนี้: Next.js 16 static export + Tailwind 4, โค้ดอยู่ที่ ' + contact.github + '/devpatipan.github.io\nพิมพ์ hire() เพื่อไปที่ช่องทางติดต่อ', 'font:13px/1.6 sans-serif;color:#a3a9b8');
    (window as unknown as { hire: () => string }).hire = () => { go('contact'); return `ขอบคุณครับ ติดต่อได้ที่ ${contact.email}`; };
  }, []);

  const run = (raw: string) => {
    const cmd = raw.trim().replace(/\s+/g, ' ');
    if (!cmd) return;
    last.current = cmd;
    const [name, ...args] = cmd.toLowerCase().split(' ');
    const arg = args.join(' ');
    let out: ReactNode = null;

    if (name === 'clear') return setLines([]);
    if (name === 'help') out = <>คำสั่ง: <Cmds list={['ls projects', 'open <ชื่อโปรเจกต์>', 'cd <section>', 'whoami', 'contact', 'github', 'clear']} run={run} /></>;
    else if (name === 'whoami') out = 'ปฏิภาณ เรืองยงค์ · Frontend / Mobile / Full-Stack Developer · นักศึกษาวิทยาการคอมพิวเตอร์ มรภ.สุรินทร์';
    else if (name === 'ls' && (!arg || arg === '~')) out = <Cmds list={SECTIONS.map(s => `cd ${s}`)} run={run} />;
    else if (name === 'ls' && arg.replace(/\/$/, '') === 'projects') out = <Cmds list={projects.map(p => `open ${p.slug}`)} run={run} />;
    else if (name === 'cd' || (name === 'ls' && SECTIONS.includes(arg))) {
      const id = arg.replace(/^~\/?/, '').replace(/\/$/, '');
      if (SECTIONS.includes(id)) { go(id); out = `→ ~/${id}`; }
      else out = `cd: ไม่มีโฟลเดอร์ ${arg || '(ว่าง)'} ลอง ls`;
    }
    else if (name === 'open' || name === 'cat') {
      const p = projects.find(p => p.slug === arg.replace(/^projects\//, '').replace(/\/$/, ''));
      if (p) { router.push(`/projects/${p.slug}/`); out = `→ ${p.title}`; }
      else if (arg === 'github') { window.open(contact.github, '_blank', 'noopener'); out = `→ ${contact.github}`; }
      else out = `${name}: ไม่พบ ${arg || '(ว่าง)'} ลอง ls projects`;
    }
    else if (name === 'github') { window.open(contact.github, '_blank', 'noopener'); out = `→ ${contact.github}`; }
    else if (name === 'contact' || name === 'hire' || cmd.toLowerCase() === 'sudo hire patipan') { go('contact'); out = <>→ <span className="text-mint">{contact.email}</span> · {contact.phone}</>; }
    else if (name === 'sudo') out = 'ไม่มีสิทธิ์ sudo ที่นี่ ลอง sudo hire patipan';
    else if (name === 'rm') out = 'ใจเย็น ๆ ครับ ลองใช้ DevSweep แทน';
    else out = <>ไม่รู้จักคำสั่ง {name} ลอง <Cmds list={['help']} run={run} /></>;

    setLines(l => [...l, <p key={l.length + cmd}><span className="text-fg-3">$</span> <span className="text-fg-2">{cmd}</span></p>, <div key={l.length + cmd + '>'} className="text-fg-2 font-sans">{out}</div>].slice(-KEEP));
  };

  return (
    <div>
      <div aria-live="polite">{lines}</div>
      <form onSubmit={e => { e.preventDefault(); run(value); setValue(''); }} className="flex items-center gap-2">
        <span className="text-fg-3">$</span>
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => { if (e.key === 'ArrowUp' && last.current) { e.preventDefault(); setValue(last.current); } }}
          aria-label="พิมพ์คำสั่ง เช่น help"
          placeholder="help"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          // 16px on phones stops iOS from zooming into the field
          className="min-w-0 flex-1 bg-transparent text-base md:text-sm text-fg caret-mint outline-none placeholder:text-fg-3/60"
        />
      </form>
      {!lines.length && <div className="mt-1"><Cmds list={SUGGEST} run={run} /></div>}
    </div>
  );
}

function Cmds({ list, run }: { list: string[]; run: (c: string) => void }) {
  return (
    <span className="inline-flex flex-wrap gap-x-3 gap-y-1 align-top font-mono">
      {list.map(c => c.includes('<')
        ? <span key={c} className="text-fg-3">{c}</span>
        : <button key={c} type="button" onClick={() => run(c)} className="text-mint/80 hover:text-mint underline decoration-mint/30 underline-offset-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">{c}</button>)}
    </span>
  );
}
