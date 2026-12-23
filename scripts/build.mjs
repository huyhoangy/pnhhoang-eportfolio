import { access, copyFile, cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { locales, profile, projects, projectPath } from '../src/content.mjs';
import { renderHome, renderProject } from '../src/render.mjs';

export const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
export const output = path.join(root, 'dist');

async function exists(file) {
  try { await access(file); return true; }
  catch { return false; }
}

export async function build() {
  const assetSource = path.join(root, 'assets');
  const assetOutput = path.join(output, 'assets');
  const documents = [
    ['CV_PhamNguyenHuyHoang_2113.pdf', 'CV_PhamNguyenHuyHoang_2113.pdf'],
    ['CV_FEATURES.md', 'chefmatch-description.md'],
    ['MO-TA-DU-AN-CV.md', 'myformcoach-description.md'],
  ];
  for (const [file] of documents) await access(path.join(root, file));
  if (path.dirname(output) !== root || path.basename(output) !== 'dist') throw new Error('Invalid build output path');
  await rm(output, { recursive: true, force: true });
  await mkdir(assetOutput, { recursive: true });

  // Only the intended site assets and the three referenced documents enter dist.
  await cp(assetSource, assetOutput, { recursive: true });
  await Promise.all([
    copyFile(path.join(root, 'src/styles.css'), path.join(assetOutput, 'styles.css')),
    copyFile(path.join(root, 'src/app.js'), path.join(assetOutput, 'app.js')),
    ...documents.map(([source, target]) => copyFile(path.join(root, source), path.join(assetOutput, target))),
  ]);

  const assets = {
    images: new Set(await readdir(assetSource)),
    portrait: null,
  };
  for (const filename of ['portrait.jpg', 'portrait.webp', 'portrait.png']) {
    if (await exists(path.join(assetSource, filename))) {
      assets.portrait = filename;
      break;
    }
  }

  const paths = [];
  async function writePage(urlPath, html) {
    const folder = path.join(output, urlPath.slice(1));
    await mkdir(folder, { recursive: true });
    await writeFile(path.join(folder, 'index.html'), html, 'utf8');
    paths.push(urlPath);
  }

  for (const lang of Object.keys(locales)) {
    await writePage(locales[lang].path, renderHome(lang, assets));
    for (const project of projects) await writePage(projectPath(project.id, lang), renderProject(project, lang, assets));
  }

  const baseUrl = `https://${profile.domain}`;
  await writeFile(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(url => `\n  <url><loc>${baseUrl}${url}</loc></url>`).join('')}\n</urlset>\n`);

  console.log(`Built ${paths.length} pages into ${output}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build();
}
