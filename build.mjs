// 静态站构建：node build.mjs  →  输出到 dist/
// 只依赖 Node 标准库，Cloudflare Pages 上不用装依赖。
import { readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pages, notFound } from './content.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const config = JSON.parse(await readFile(path.join(root, 'site.config.json'), 'utf8'));

const tokens = {
  '{{BRAND}}': config.brand,
  '{{BRAND_ZH}}': config.brandZh,
  '{{BRAND_ZH_HANT}}': config.brandZhHant,
  '{{LEGAL_NAME_EN}}': config.legalNameEn,
  '{{LEGAL_NAME_ZH}}': config.legalNameZh,
  '{{ENTITY_NOTE_EN}}': config.entityNoteEn,
  '{{ENTITY_NOTE_ZH}}': config.entityNoteZh,
  '{{ENTITY_NOTE_ZH_HANT}}': config.entityNoteZhHant,
  '{{ORIGIN}}': config.origin,
  '{{CONTACT_EMAIL}}': config.contactEmail,
  '{{EFFECTIVE_DATE}}': config.effectiveDate,
  '{{UPDATED_DATE}}': config.lastUpdated,
};

const fill = (s) => Object.entries(tokens).reduce((out, [k, v]) => out.split(k).join(v), s);

const ui = {
  en: {
    brandLink: `/${''}`,
    home: '/',
    draft:
      'Draft — placeholder text for development builds. The final legal text will replace this before release.',
    footerNote: 'This page is provided for App Store listing and in-app links.',
    navLabel: 'Primary',
  },
  zh: {
    home: '/zh/',
    draft: '占位版本 — 供开发期与审核使用，正式法务文本将在上线前替换。',
    footerNote: '本页用于 App Store 上架信息与应用内链接。',
    navLabel: '主导航',
  },
  'zh-Hant': {
    home: '/zh-Hant/',
    draft: '佔位版本 — 供開發期與審核使用，正式法務文本將在上線前替換。',
    footerNote: '本頁用於 App Store 上架資訊與應用程式內連結。',
    navLabel: '主導覽',
  },
};

// 页面语言 → html lang / hreflang 标签；从 alt 路径反推「切换目标语言」。
const htmlLang = { en: 'en', zh: 'zh-Hans', 'zh-Hant': 'zh-Hant' };
const altLang = (p) =>
  p.startsWith('/zh-Hant/') ? 'zh-Hant' : p.startsWith('/zh/') ? 'zh-Hans' : 'en';

// 语言下拉：三语各自跳到「同一页面」的对应版本。
// 同 id 找不到（如 404 页）时降级到该语言首页。
const LANG_OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '简体中文' },
  { code: 'zh-Hant', label: '繁體中文' },
];
const langHome = { en: '/', zh: '/zh/', 'zh-Hant': '/zh-Hant/' };
function langSelectHtml(id, current) {
  const options = LANG_OPTIONS.map(({ code, label }) => {
    const page = pages.find((p) => p.id === id && p.lang === code);
    const href = page ? page.path : langHome[code];
    return `<option value="${href}"${code === current ? ' selected' : ''}>${label}</option>`;
  }).join('\n        ');
  return `<select class="lang" aria-label="Language" onchange="location.href=this.value">\n        ${options}\n      </select>`;
}

// 首版只发布中英法律页面 + 支持页（ASC 技术支持网址必须是可访问的网页），主页不部署（legalOnly=true 时）
const legalOnly = config.legalOnly === true;
const builtPages = legalOnly
  ? pages.filter((p) => p.id === 'privacy' || p.id === 'terms' || p.id === 'support')
  : pages;

const navItems = (lang) => builtPages.filter((p) => p.lang === lang).map((p) => ({ ...p }));

function layout({ id, lang, title, description, path: pagePath, alt, body }) {
  const t = ui[lang];
  const nav = navItems(lang)
    .map(
      (p) =>
        `<a href="${p.path}"${p.path === pagePath ? ' aria-current="page"' : ''}>${p.nav}</a>`
    )
    .join('\n        ');
  const canonical = config.origin.replace(/\/$/, '') + pagePath;
  const draft = config.draft ? `<div class="draft" role="note">${t.draft}</div>` : '';

  const altTargetLang = altLang(alt || '/');

  return `<!doctype html>
<html lang="${htmlLang[lang] || 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fill(title)}</title>
<meta name="description" content="${fill(description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="${altTargetLang}" href="${config.origin.replace(/\/$/, '') + (alt || '/')}">
<meta property="og:type" content="website">
<meta property="og:title" content="${fill(title)}">
<meta property="og:description" content="${fill(description)}">
<meta property="og:url" content="${canonical}">
<meta name="theme-color" content="#fbfaf7">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    ${legalOnly ? `<span class="brand">${config.brand}</span>` : `<a class="brand" href="${t.home}">${config.brand}</a>`}
    <nav aria-label="${t.navLabel}">
        ${nav}
        ${langSelectHtml(id, lang)}
    </nav>
  </div>
  ${draft}
</header>
<main id="main" class="wrap">
${fill(body)}
</main>
<footer class="site-footer">
  <div class="wrap">
    <p class="legal">© ${new Date().getFullYear()} ${config.legalNameEn} · ${config.legalNameZh}</p>
    <p class="fine">${t.footerNote} · <a href="mailto:${config.contactEmail}">${config.contactEmail}</a></p>
  </div>
</footer>
</body>
</html>
`;
}

// 清空 dist
await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, 'assets'), { recursive: true });

for (const page of builtPages) {
  const dir = page.path.endsWith('/') ? path.join(dist, page.path) : path.join(dist, path.dirname(page.path));
  await mkdir(dir, { recursive: true });
  const html = layout({ ...page, title: page.title, description: page.description });
  const file = page.path.endsWith('/')
    ? path.join(dist, page.path, 'index.html')
    : path.join(dist, page.path);
  await writeFile(file, html, 'utf8');
}

// Cloudflare Pages 只认根目录一个 404.html，因此做成中英双语
await writeFile(
  path.join(dist, '404.html'),
  layout({
    lang: 'en',
    title: notFound.en.title,
    description: notFound.en.title,
    path: '/404',
    alt: legalOnly ? '/zh/privacy/' : '/zh/',
    body: legalOnly
      ? '<h1>Page not found</h1><p class="lead">That page does not exist.</p><hr class="rule"><h1>页面不存在</h1><p class="lead">这个地址没有内容。</p>'
      : `${notFound.en.body}\n<hr class="rule">\n${notFound.zh.body}`,
  }),
  'utf8'
);

await copyFile(path.join(root, 'assets', 'style.css'), path.join(dist, 'assets', 'style.css'));
await copyFile(path.join(root, 'assets', 'favicon.svg'), path.join(dist, 'assets', 'favicon.svg'));

const paths = builtPages.map((p) => p.path);
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (p) =>
      `  <url><loc>${config.origin.replace(/\/$/, '') + p}</loc><lastmod>${config.lastUpdated}</lastmod></url>`
  )
  .join('\n')}
</urlset>
`,
  'utf8'
);

await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${config.origin.replace(/\/$/, '')}/sitemap.xml\n`,
  'utf8'
);

// AdMob app-ads.txt：应用所有权验证 + 授权卖方声明（2026-12-25 接入 AdMob 激励视频）
await writeFile(
  path.join(dist, 'app-ads.txt'),
  'google.com, pub-9790105553357755, DIRECT, f08c47fec0942fa0\n',
  'utf8'
);

await writeFile(
  path.join(dist, '_headers'),
  `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`,
  'utf8'
);

console.log(`built ${builtPages.length + 1} pages → dist/`);

const todos = builtPages.reduce((n, p) => n + (p.body.match(/class="todo"/g) || []).length, 0);
if (todos) console.log(`⚠ 还有 ${todos} 处「待补」在上线前需要替换（grep 'class="todo"' content.mjs）`);
