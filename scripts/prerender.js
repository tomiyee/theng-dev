// Prerenders static routes into the client build so link-preview crawlers and
// search engines (which often don't run JavaScript) receive real HTML.
// Runs after `vite build` (client -> build/) and `vite build --ssr` (-> build-ssr/).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(root, 'build');
const ssrDir = path.join(root, 'build-ssr');

const routes = [
  { url: '/', out: 'index.html' },
  { url: '/projects', out: 'projects/index.html' },
];

const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
const { render } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

for (const { url, out } of routes) {
  const { html, head } = render(url);
  const canonical = `https://theng.dev${url}`;
  const page = template
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html)
    .replaceAll('href="https://theng.dev/"', `href="${canonical}"`)
    .replace(
      'property="og:url" content="https://theng.dev/"',
      `property="og:url" content="${canonical}"`,
    );
  const outPath = path.join(buildDir, out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, page);
  console.log(`prerendered ${url} -> build/${out}`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
