# Patipan.dev — Portfolio

เว็บ portfolio ของ ปฏิภาณ เรืองยงค์ · **https://devpatipan.github.io/**

Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS 4 · Motion · MDX · Supabase (ปุ่มหัวใจ)

## รัน

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site -> out/
npm run lint
```

push ขึ้น `main` แล้ว GitHub Actions จะ build และ deploy ขึ้น GitHub Pages ให้อัตโนมัติ (`.github/workflows/deploy.yml`)

## แก้เนื้อหา

| อยากแก้ | ไฟล์ |
|---|---|
| ผลงาน, ทักษะ, ประสบการณ์, สถิติ, ช่องทางติดต่อ | `lib/data.ts` |
| รูปผลงาน | `public/projects/<slug>/` แล้วอ้างใน `lib/data.ts` |
| บทความ | สร้าง `app/blog/<slug>/page.mdx` แล้วเพิ่มรายการใน `posts` ของ `lib/data.ts` |

แต่ละผลงานใน `projects` จะได้หน้า `/projects/<slug>/` และการ์ด preview เวลาแชร์ลิงก์ (ใช้รูป `cover`) อัตโนมัติ

## ปุ่มหัวใจ (นับยอดถูกใจ)

1. สร้างโปรเจกต์ที่ [supabase.com](https://supabase.com) แล้วรัน `supabase/likes.sql` ใน SQL Editor
2. ในเครื่อง: สร้าง `.env.local`
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
   ```
3. บน GitHub: Settings → Secrets and variables → Actions → **Variables** เพิ่ม `SUPABASE_URL` และ `SUPABASE_ANON_KEY`

ถ้ายังไม่ตั้งค่า ปุ่มจะยังกดได้แต่ไม่แสดงตัวเลข
