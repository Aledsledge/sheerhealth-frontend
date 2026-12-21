// Produce direct-request metadata for public route rewrites from the built SPA shell.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pages, aliases, metadataFor, siteUrl, privatePaths } from '../src/seo/pageMetadata.js';

const html = await readFile('build/index.html', 'utf8');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const filename = (route) => route.slice(1).toLowerCase() + '.html';
await mkdir('build/seo-pages', { recursive: true });

function render(meta) {
  let output = html.replace(/<title>[^<]*<\/title>/, '<title>' + escape(meta.title) + '</title>')
    .replace(/<meta name="description"[^>]*>/, meta.description ? '<meta name="description" content="' + escape(meta.description) + '" />' : '');
  const tags = [
    meta.canonical ? '<link rel="canonical" href="' + escape(meta.canonical) + '" />' : '',
    meta.robots ? '<meta name="robots" content="' + meta.robots + '" />' : '',
    meta.canonical ? '<meta property="og:title" content="' + escape(meta.title) + '" />\n<meta property="og:description" content="' + escape(meta.description) + '" />\n<meta property="og:url" content="' + escape(meta.canonical) + '" />' : '',
  ].filter(Boolean).join('\n');
  return output.replace('</head>', tags + '\n</head>');
}

for (const path of [...Object.keys(pages).filter(p => p !== '/'), ...Object.keys(aliases)]) {
  await writeFile('build/seo-pages/' + filename(path), render(metadataFor(path)));
}
await writeFile('build/seo-pages/private.html', render(metadataFor(privatePaths[0])));
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  Object.keys(pages).map(path => '  <url><loc>' + escape(siteUrl + path) + '</loc></url>').join('\n') +
  '\n</urlset>\n';
await writeFile('build/sitemap.xml', sitemap);
await writeFile('build/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + '/sitemap.xml\n');
