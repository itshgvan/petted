// Xuất bảng đối chiếu từ dữ liệu (cần Node 22.18+)
import { writeFileSync } from 'node:fs';
import * as c from '../src/data/content.ts';
import * as p from '../src/data/products.ts';
const rows = ['| Trang | Vị trí | Nội dung trong code | Đối chiếu với Figma |', '|---|---|---|---|'];
const walk = (page: string, at: string, v: unknown) => {
  if (typeof v === 'string') { if (!/^#/.test(v) && !/(slug|photo|color|accent|icon)$/.test(at)) rows.push(`| ${page} | ${at} | ${v.replace(/\*\*/g, '')} | ☐ |`); }
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(page, `${at}.${k}`, x);
};
walk('Home / Package', 'intro', c.packageIntro); walk('Home', 'tagline', c.tagline); walk('Home', 'journey', c.journey);
walk('Home / About Us', 'about', c.aboutText); walk('About Us', 'story', c.story);
p.products.forEach(x => walk(x.title, 'product', x));
walk('3 trang gói', 'weights', p.weights); walk('3 trang gói', 'seeds', p.seeds);
writeFileSync('DOI-CHIEU-NOI-DUNG.md', rows.join('\n') + '\n');
